# Saca la silueta de la persona cuadro a cuadro (para el estilo «detras»: el texto va DETRÁS de ella).
# Corre en la CPU, en Mac y en Windows, sin instalar nada aparte de uv: el modelo viene dentro de mediapipe.
# Uso: la llama render.mjs (estilo «detras») con uv y versiones fijas de mediapipe; a mano:
#   uv run --no-project --python 3.12 --with mediapipe==0.10.15 --with "numpy<2" --with jax==0.4.30 --with jaxlib==0.4.30 \
#     --with opencv-contrib-python==4.10.0.84 python mascara.py cortado.mp4 mascara.mp4
# Salida: un video en grises del mismo largo (blanco = persona, negro = fondo), a 1080×1920 y 30 cuadros.
import subprocess, sys, time
import numpy as np
import cv2
import mediapipe as mp

entrada, salida = sys.argv[1], sys.argv[2]
W, H = 1080, 1920
w, h = 540, 960  # se segmenta a la mitad: el modelo trabaja a 256 px igual y así va 4 veces más rápido

lee = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-i", entrada, "-vf", f"scale={w}:{h}", "-pix_fmt", "rgb24",
                        "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
escribe = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "gray", "-s", f"{w}x{h}",
                            "-r", "30", "-i", "-", "-vf", f"scale={W}:{H}:flags=bicubic", "-c:v", "libx264", "-crf", "16",
                            "-preset", "veryfast", "-pix_fmt", "yuv420p", salida], stdin=subprocess.PIPE)

seg = mp.solutions.selfie_segmentation.SelfieSegmentation(model_selection=0)  # 0 = modelo general (256×256), el más fino
guiado = hasattr(cv2, "ximgproc")
prev, n, t0 = None, 0, time.time()
tam = w * h * 3
while True:
    buf = lee.stdout.read(tam)
    if len(buf) < tam:
        break
    rgb = np.frombuffer(buf, np.uint8).reshape(h, w, 3)
    m = seg.process(rgb).segmentation_mask.astype(np.float32)  # 0..1
    # borde pegado al pelo y a la ropa: el cuadro mismo guía el borde de la máscara
    if guiado:
        m = cv2.ximgproc.guidedFilter(rgb, m, 6, 1e-3)
    # sin parpadeo: se mezcla un poco con el cuadro anterior
    m = m if prev is None else 0.65 * m + 0.35 * prev
    prev = m
    # borde firme pero suave (curva en S)
    a = np.clip((m - 0.35) / 0.3, 0, 1)
    a = a * a * (3 - 2 * a)
    escribe.stdin.write((a * 255).astype(np.uint8).tobytes())
    n += 1
    if n % 150 == 0:
        print(f"  silueta: {n // 30} s", flush=True)
escribe.stdin.close(); escribe.wait(); lee.wait()
print(f"silueta lista: {n} cuadros en {time.time() - t0:.0f} s")
if n == 0:
    sys.exit(1)
