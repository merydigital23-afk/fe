# Herramientas de contenido (FÓRMULA 100K)

Las 4 herramientas del curso están guardadas en `.claude/skills/`:
- guion-que-vende-f100k (guiones de reel)
- carrusel-viral-formula100k y carrusel-formatos-f100k (carruseles, 35 formatos, exportan PNG)
- edicion-con-tu-video-f100k (edición de video)

Se cargan solas en cualquier chat nuevo de este repositorio.

Para exportar un carrusel en una sesión nueva en la nube:
1. `cd .claude/skills/carrusel-formatos-f100k && npm install` (baja puppeteer, una sola vez por sesión)
2. `CHROME_PATH=/home/user/fe/herramientas/chrome-sin-sandbox.sh node .claude/skills/carrusel-formatos-f100k/build.js carrusel.html`

Ejemplo ya armado: `carruseles/2026-12-13_kodak-lo-viejo-vuelve/carrusel.html` (se puede copiar como base).
