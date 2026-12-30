# Transcribe un audio en español con tiempos por palabra (faster-whisper, corre en la CPU).
# Uso: uv run --no-project --with faster-whisper python transcribir.py audio.wav palabras.json [modelo]
import json, sys, wave
import numpy as np
from faster_whisper import WhisperModel

audio, salida = sys.argv[1], sys.argv[2]
modelo = sys.argv[3] if len(sys.argv) > 3 else "small"
# El wav (16 kHz mono) se lee aquí: así no depende del decodificador de video de Python.
with wave.open(audio) as f:
    pcm = np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
m = WhisperModel(modelo, device="cpu", compute_type="int8")
segs, _ = m.transcribe(pcm, language="es", word_timestamps=True, vad_filter=True,
                       condition_on_previous_text=False)
palabras = []
for s in segs:
    for w in (s.words or []):
        t = w.word.strip()
        if t:
            palabras.append({"w": t, "s": round(w.start, 2), "e": round(w.end, 2)})
            print(t, end=" ", flush=True)
print()
json.dump(palabras, open(salida, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
