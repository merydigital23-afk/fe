#!/bin/bash
# Uso: bash instalar.sh            → revisa lo que hace falta (Node 18+, ffmpeg, uv, Google Chrome) e instala el motor de render.
#      bash instalar.sh --detras   → además deja bajado el recortador de silueta del estilo «detras» (~250 MB, 1 a 3 min, una sola vez).
# NO instala programas por su cuenta: dice el comando exacto para cada uno que falte.
K="$(cd "$(dirname "$0")/.." && pwd)"; falta=0
ok() { echo "✓ $1"; }; no() { echo "✗ $1 → $2"; falta=1; }
command -v node >/dev/null && ok "Node $(node -v)" || no "Node 18+" "Mac: brew install node · Windows: winget install OpenJS.NodeJS"
command -v ffmpeg >/dev/null && ok "ffmpeg" || no "ffmpeg" "Mac: brew install ffmpeg · Windows: winget install Gyan.FFmpeg"
command -v uv >/dev/null && ok "uv (para escuchar el video)" || no "uv" "Mac: brew install uv · Windows: winget install astral-sh.uv"
if [ -d "/Applications/Google Chrome.app" ] || command -v google-chrome >/dev/null || command -v chrome >/dev/null || [ -f "/c/Program Files/Google/Chrome/Application/chrome.exe" ]; then ok "Google Chrome"; else no "Google Chrome" "descárgalo de google.com/chrome"; fi
if command -v npm >/dev/null; then (cd "$K" && npm i --silent >/dev/null 2>&1) && ok "motor de render" || no "motor de render" "corre npm i dentro de $K"; fi
if [ "$1" = "--detras" ] && command -v uv >/dev/null; then
  echo "Bajando el recortador de silueta (estilo «detras»; 1 a 3 minutos la primera vez)…"
  uv run --no-project --python 3.12 --with mediapipe==0.10.14 --with "numpy<2" --with jax==0.4.30 --with jaxlib==0.4.30 \
    --with opencv-contrib-python==4.10.0.84 python -c "import mediapipe as mp; mp.solutions.selfie_segmentation.SelfieSegmentation(model_selection=0)" >/dev/null 2>&1 \
    && ok "recortador de silueta (estilo detras)" || no "recortador de silueta" "revisa tu internet y vuelve a correr: bash instalar.sh --detras (en Windows ARM no funciona: usa otro estilo)"
fi
[ $falta = 0 ] && echo "TODO_LISTO" || { echo "Instala lo que falta (después cierra y abre la terminal) y vuelve a correr este script."; exit 1; }
