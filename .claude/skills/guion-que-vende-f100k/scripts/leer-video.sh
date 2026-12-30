#!/usr/bin/env bash
# leer-video.sh — intenta leer lo que dice un video de Instagram o TikTok.
# NUNCA instala nada. Si falta una herramienta, lo dice y termina.
#
# Uso:  bash leer-video.sh "<link>" "<carpeta temporal>"
# Última línea impresa (lo que lee Claude):
#   TRANSCRIPCION_OK <archivo>   lo que se dice + el caption
#   SOLO_CAPTION <archivo>       solo el caption (no hubo audio o no hay whisper)
#   SIN_HERRAMIENTAS             no hay yt-dlp en esta computadora
#   NO_SE_PUDO                   hay herramientas pero la plataforma no dejó bajarlo

LINK="${1:-}"
DIR="${2:-${TMPDIR:-/tmp}/guion-que-vende}"
MAX_SEG=300   # videos de más de 5 min no se transcriben (tardaría demasiado en vivo)

if [ -z "$LINK" ]; then echo "Falta el link."; echo "NO_SE_PUDO"; exit 0; fi
mkdir -p "$DIR" && cd "$DIR" || { echo "NO_SE_PUDO"; exit 0; }
rm -f ref.* lectura.txt

if ! command -v yt-dlp >/dev/null 2>&1; then
  echo "yt-dlp no está instalado."
  echo "SIN_HERRAMIENTAS"; exit 0
fi

# 1) Datos del post (caption y duración) sin bajar el video
if ! yt-dlp --no-warnings -q --socket-timeout 20 --skip-download --write-info-json \
     -o "ref.%(ext)s" "$LINK" >/dev/null 2>&1; then
  echo "La plataforma no dejó leer el post (puede ser privado o pedir inicio de sesión)."
  echo "NO_SE_PUDO"; exit 0
fi

INFO=$(ls ref*.info.json 2>/dev/null | head -1)
leer_json () {  # leer_json <campo>
  python3 - "$INFO" "$1" <<'PY' 2>/dev/null
import json, sys
d = json.load(open(sys.argv[1]))
v = d.get(sys.argv[2])
print("" if v is None else v)
PY
}
CAPTION=$(leer_json description)
DURACION=$(leer_json duration)
{
  echo "=== CAPTION ==="
  echo "${CAPTION:-(sin caption)}"
  echo ""
  echo "Duración (s): ${DURACION:-desconocida}"
} > lectura.txt

# 2) Transcripción, solo si hay whisper y ffmpeg
if ! command -v whisper >/dev/null 2>&1 || ! command -v ffmpeg >/dev/null 2>&1; then
  echo "No hay whisper/ffmpeg: solo se pudo leer el caption."
  echo "SOLO_CAPTION $DIR/lectura.txt"; exit 0
fi
DUR_ENTERA=${DURACION%.*}
if [ -n "$DUR_ENTERA" ] && [ "$DUR_ENTERA" -gt "$MAX_SEG" ] 2>/dev/null; then
  echo "El video dura más de 5 minutos: solo se leyó el caption."
  echo "SOLO_CAPTION $DIR/lectura.txt"; exit 0
fi

if ! yt-dlp --no-warnings -q --socket-timeout 20 -f "ba/b" -x --audio-format mp3 \
     -o "ref.%(ext)s" "$LINK" >/dev/null 2>&1 || [ ! -s ref.mp3 ]; then
  echo "No se pudo bajar el audio: solo se leyó el caption."
  echo "SOLO_CAPTION $DIR/lectura.txt"; exit 0
fi

# El modelo "base" es rápido (segundos para un reel). La primera vez se descarga (~140 MB).
if whisper ref.mp3 --model base --output_format txt --output_dir . --fp16 False >/dev/null 2>&1 \
   && [ -s ref.txt ]; then
  { echo ""; echo "=== LO QUE SE DICE (transcripción automática, puede tener errores) ==="; cat ref.txt; } >> lectura.txt
  PALABRAS=$(wc -w < ref.txt | tr -d ' ')
  if [ "${PALABRAS:-0}" -lt 8 ]; then
    echo "" >> lectura.txt
    echo "(Casi no hay voz: probablemente el video se apoya en lo visual o en texto en pantalla.)" >> lectura.txt
  fi
  echo "TRANSCRIPCION_OK $DIR/lectura.txt"
else
  echo "whisper falló: solo se leyó el caption."
  echo "SOLO_CAPTION $DIR/lectura.txt"
fi
