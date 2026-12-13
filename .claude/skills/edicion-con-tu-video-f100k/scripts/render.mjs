#!/usr/bin/env node
// render.mjs — arma el reel final: el video cortado + la capa del estilo que pide plan.json.
//
// Uso: node render.mjs <carpeta>            → <carpeta>/final.mp4 + <carpeta>/hoja.jpg (un cuadro cada 2 s para revisar)
//      node render.mjs <carpeta> --vista    → solo hoja.jpg, rápido (para revisar antes del render completo)
// La carpeta es la que dejó preparar.mjs (cortado.mp4 + palabras.json) con el plan.json que escribe Claude.
// Como nada se anima (todo entra con corte seco), la capa solo se dibuja cuando cambia algo: el render tarda segundos.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
let chromium;
for (const base of [join(aqui, '..') + '/', process.cwd() + '/']) { try { chromium = createRequire(base)('playwright-core').chromium; break; } catch {} }
if (!chromium) { console.error('Falta el motor de render: corre scripts/instalar.sh (instala playwright-core).'); process.exit(1); }

const dir = resolve(process.argv[2] || '.');
const vista = process.argv.includes('--vista');
for (const f of ['cortado.mp4', 'palabras.json', 'plan.json']) if (!existsSync(join(dir, f))) { console.error(`✗ falta ${f} en ${dir}`); process.exit(1); }
const plan = JSON.parse(readFileSync(join(dir, 'plan.json'), 'utf8'));
const palabras = JSON.parse(readFileSync(join(dir, 'palabras.json'), 'utf8'));
const ESTILOS = ['subtitulos', 'split', 'fotos', 'detras', 'notitas'];
if (!ESTILOS.includes(plan.estilo)) { console.error(`✗ plan.estilo tiene que ser uno de: ${ESTILOS.join(', ')}`); process.exit(1); }
for (const s of [...(plan.fotos || []).flatMap((b) => b.imgs || []), ...(plan.polaroids || []).map((p) => p.img)])
  if (!s || !existsSync(join(dir, s))) { console.error(`✗ falta la foto ${s}`); process.exit(1); }
const LUGARES = ['arriba-izq', 'arriba-der', 'medio-izq', 'medio-der'];
for (const n of [...(plan.notas || []), ...(plan.polaroids || [])]) {
  if (n.lado && !LUGARES.includes(n.lado)) { console.error(`✗ lado «${n.lado}» no existe: usa ${LUGARES.join(', ')}`); process.exit(1); }
  if (!(n.hasta > n.desde)) { console.error(`✗ una nota o polaroid tiene «hasta» antes que «desde» (${n.desde}–${n.hasta})`); process.exit(1); }
}

const FPS = 30;
const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', join(dir, 'cortado.mp4')]).toString());
const N = Math.floor(dur * FPS);

// Estilo «detras»: la silueta de la persona cuadro a cuadro (mascara.mp4). Se hace una vez por video.
const mascara = join(dir, 'mascara.mp4');
// versiones fijas: las mismas en Mac y Windows (mediapipe trae adentro el modelo que recorta a la persona)
const RECORTADOR = ['run', '--no-project', '--python', '3.12', '--with', 'mediapipe==0.10.15', '--with', 'numpy<2', '--with', 'jax==0.4.30',
  '--with', 'jaxlib==0.4.30', '--with', 'opencv-contrib-python==4.10.0.84'];
let cabeza = null;
if (plan.estilo === 'detras') {
  const vieja = existsSync(mascara) && statSync(mascara).mtimeMs < statSync(join(dir, 'cortado.mp4')).mtimeMs;
  if (!existsSync(mascara) || vieja) {
    console.log('Recortando tu silueta para poner el texto detrás de ti (la primera vez baja el recortador, 1 a 2 minutos)…');
    try {
      execFileSync('uv', [...RECORTADOR, 'python', join(aqui, 'mascara.py'), join(dir, 'cortado.mp4'), mascara], { stdio: 'inherit' });
    } catch { console.error('✗ No se pudo recortar la silueta. Revisa que uv esté instalado (corre scripts/instalar.sh) y que haya internet la primera vez.'); process.exit(1); }
  }
  // lo más alto de la cabeza: se mide en 7 momentos del video y se queda la mediana
  const alturas = [];
  for (let k = 1; k <= 7; k++) {
    const raw = execFileSync('ffmpeg', ['-loglevel', 'error', '-ss', String((dur * k) / 8), '-i', mascara, '-frames:v', '1', '-vf', 'scale=108:192,format=gray', '-f', 'rawvideo', '-']);
    for (let y = 0; y < 192; y++) { let c = 0; for (let xx = 20; xx < 88; xx++) if (raw[y * 108 + xx] > 128) c++; if (c >= 3) { alturas.push(y * 10); break; } }
  }
  alturas.sort((a, b) => a - b);
  cabeza = alturas.length ? alturas[Math.floor(alturas.length / 2)] : 560;
  console.log(`silueta: cabeza a ${cabeza} px de arriba`);
}

// Página de la capa, en la carpeta del video para que las rutas de fotos/ funcionen
const fam = (n, pesos) => `family=${encodeURIComponent(n).replace(/%20/g, '+')}${pesos}`;
const familias = [fam(plan.fuente || 'Anton', ''), fam(plan.fuente_texto || 'Inter', ':wght@600;800'), fam('Playfair Display', ':ital@1')];
// letras a mano: Caveat trae varios gruesos; las otras (Kalam, Gochi Hand…) se piden tal cual para no romper el pedido
if (plan.estilo === 'notitas') familias.push(fam(plan.fuente_mano || 'Caveat', (plan.fuente_mano || 'Caveat') === 'Caveat' ? ':wght@600;700' : ''), fam(plan.fuente_marcador || 'Permanent Marker', ''));
// un <link> por letra: si una no existe, las demás cargan igual
const fuentes = familias.map((f) => `<link href="https://fonts.googleapis.com/css2?${f}&display=block" rel="stylesheet">`).join('\n');
const html = readFileSync(join(aqui, '..', 'motor', 'capa.html'), 'utf8')
  .replace('<!--FUENTES-->', fuentes)
  .replace('/*DATOS*/', `window.DATOS = ${JSON.stringify({ plan, palabras, cabeza })};`);
const pagina = join(dir, '.capa.html');
writeFileSync(pagina, html);

const flags = { args: ['--allow-file-access-from-files', ...(process.platform === 'linux' ? ['--no-sandbox'] : [])] };
let nav; try { nav = await chromium.launch({ channel: 'chrome', ...flags }); } catch { nav = await chromium.launch(flags); }
const pag = await nav.newPage({ viewport: { width: 1080, height: 1920 } });
const errores = []; pag.on('pageerror', (e) => errores.push(e.message));
await pag.goto('file://' + pagina);
try { await pag.evaluate(() => window.LISTO); } catch (e) { console.error('✗', e.message); await nav.close(); process.exit(1); }
const malas = await pag.evaluate(() => [...document.fonts].filter((f) => f.status === 'error').map((f) => f.family));
if (malas.length) console.warn('⚠ no cargó la fuente', malas.join(', '), '(revisa el nombre exacto en Google Fonts o la conexión)');

// Tramos donde la capa no cambia
const tramos = [];
for (let f = 0; f < N; f++) {
  const k = await pag.evaluate((t) => window.estado(t), f / FPS);
  if (!tramos.length || tramos[tramos.length - 1].k !== k) tramos.push({ k, f });
}
const tmp = join(dir, '.capa'); rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp);
// «detras» tiene dos capas: f = la que va detrás de la persona, c = la de adelante
const capas = plan.estilo === 'detras' ? [['c', 'frente'], ['f', 'fondo']] : [['c', 'frente']];
const png = async (t, capa, archivo) => {
  const b64 = await pag.evaluate(([t, capa]) => { window.dibujar(t, capa); return document.getElementById('c').toDataURL('image/png').split(',')[1]; }, [t, capa]);
  writeFileSync(archivo, Buffer.from(b64, 'base64'));
};
for (let i = 0; i < tramos.length; i++) for (const [p, capa] of capas) await png(tramos[i].f / FPS, capa, join(tmp, `${p}${String(i).padStart(4, '0')}.png`));
await nav.close();
if (errores.length) { console.error('✗ errores en la capa:', errores.join(' | ')); process.exit(1); }
console.log(`capa: ${tramos.length} cambios en ${dur.toFixed(1)} s`);

// Lista para ffmpeg: cada imagen dura hasta el siguiente cambio
for (const [p] of capas) {
  let lista = '';
  tramos.forEach((tr, i) => {
    const hasta = i + 1 < tramos.length ? tramos[i + 1].f : N;
    lista += `file '${p}${String(i).padStart(4, '0')}.png'\nduration ${((hasta - tr.f) / FPS).toFixed(4)}\n`;
  });
  lista += `file '${p}${String(tramos.length - 1).padStart(4, '0')}.png'\n`;
  writeFileSync(join(tmp, `lista-${p}.txt`), lista);
}

// Base: el video tal cual, o (split) la persona arriba y el panel oscuro abajo
let base = '[0:v]null[base]';
if (plan.estilo === 'split') {
  const y = Math.max(0, Math.min(960, Math.round((plan.encuadre_y ?? 0.12) * 1920)));
  const completa = (plan.completa || []).map(([a, b]) => `between(t,${a},${b})`).join('+');
  base = `[0:v]split[a][b];[a]crop=1080:960:0:${y},pad=1080:1920:0:0:color=0x121214[sp];` +
    (completa ? `[sp][b]overlay=0:0:enable='${completa}'[base]` : `[b]nullsink;[sp]null[base]`);
}
let filtro = `${base};[1:v]fps=${FPS},format=rgba[c];[base][c]overlay=0:0:eof_action=pass:format=auto,format=yuv420p[v]`;
const extra = [];
if (plan.estilo === 'detras') {
  // fondo un poco apagado → palabra enorme → ella recortada encima → subtítulos
  const k = (1 - Math.max(0, Math.min(0.7, plan.fondo_oscuro ?? 0.3))).toFixed(3);
  filtro = `[0:v]split[a][b];[a]colorchannelmixer=rr=${k}:gg=${k}:bb=${k}[bg];` +
    `[2:v]fps=${FPS},format=rgba[f];[bg][f]overlay=0:0:eof_action=pass:format=auto[t1];` +
    `[3:v]format=gray,scale=1080:1920[m];[b][m]alphamerge[p];[t1][p]overlay=0:0:eof_action=pass:format=auto[t2];` +
    `[1:v]fps=${FPS},format=rgba[c];[t2][c]overlay=0:0:eof_action=pass:format=auto,format=yuv420p[v]`;
  extra.push('-f', 'concat', '-safe', '0', '-i', join(tmp, 'lista-f.txt'), ...(vista ? ['-t', String(Math.min(dur, 60))] : []), '-i', mascara);
}
const salida = join(dir, vista ? '.vista.mp4' : 'final.mp4');
const entradaVideo = vista ? ['-t', String(Math.min(dur, 60)), '-i', join(dir, 'cortado.mp4')] : ['-i', join(dir, 'cortado.mp4')];
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...entradaVideo, '-f', 'concat', '-safe', '0', '-i', join(tmp, 'lista-c.txt'), ...extra,
  '-filter_complex', filtro, '-map', '[v]', '-map', '0:a?', '-c:v', 'libx264', '-crf', vista ? '30' : '18', '-preset', vista ? 'ultrafast' : plan.estilo === 'detras' ? 'veryfast' : 'medium',
  '-c:a', 'copy', '-movflags', '+faststart', '-shortest', salida], { stdio: 'inherit' });

// Hoja de contacto: un cuadro cada 2 s, de izquierda a derecha y de arriba abajo (el 1.º es el segundo 1)
const cuadros = Math.ceil(dur / 2), cols = Math.min(6, cuadros), filas = Math.ceil(cuadros / cols);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', salida, '-vf',
  `fps=1/2,scale=270:-2,tile=${cols}x${filas}`, '-frames:v', '1', join(dir, 'hoja.jpg')]);
rmSync(tmp, { recursive: true, force: true }); rmSync(pagina, { force: true });
if (vista) rmSync(salida, { force: true });
console.log(vista ? `HOJA=${join(dir, 'hoja.jpg')}` : `FINAL=${salida}\nHOJA=${join(dir, 'hoja.jpg')}`);
