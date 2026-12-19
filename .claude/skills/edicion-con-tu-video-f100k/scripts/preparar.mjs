#!/usr/bin/env node
// preparar.mjs — deja el video listo para editar:
//   1) lo encuadra a vertical 1080×1920 a 30 cuadros (si viene horizontal, recorta al centro),
//   2) lo transcribe con tiempos por palabra (faster-whisper, local y gratis),
//   3) corta los silencios y las pausas largas (sin comerse palabras),
//   4) escribe palabras.json (tiempos ya del video cortado) y frases.txt (para leerlo rápido).
//
// Uso: node preparar.mjs <video> [carpeta] [--sin-cortes] [--pausa 0.35] [--modelo small]
// Salida en <carpeta> (por defecto, en el Escritorio: edicion-<nombre-del-video>/):
//   cortado.mp4 · palabras.json · frases.txt
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const op = (n, def) => { const i = args.indexOf(n); return i < 0 ? def : (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true); };
const sueltos = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && ['--pausa', '--modelo'].includes(args[i - 1])));
const [entrada, carpetaArg] = sueltos;
if (!entrada || !existsSync(entrada)) { console.error('uso: node preparar.mjs <video> [carpeta] [--sin-cortes] [--pausa 0.35] [--modelo small]'); process.exit(1); }

const nombre = basename(entrada).replace(/\.[^.]+$/, '').replace(/[^\wáéíóúñü-]+/gi, '-').toLowerCase();
const escritorio = existsSync(join(homedir(), 'Desktop')) ? join(homedir(), 'Desktop') : homedir();
const dir = resolve(carpetaArg || join(escritorio, `edicion-${nombre}`));
mkdirSync(join(dir, 'fotos'), { recursive: true });
const ff = (a) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a], { stdio: ['ignore', 'inherit', 'inherit'] });

// 1 · encuadre vertical
console.log('1/4 · Encuadrando a 1080×1920…');
const base = join(dir, '.base.mp4');
ff(['-i', resolve(entrada), '-vf', 'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1',
  '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-c:a', 'aac', '-ar', '48000', '-b:a', '192k', base]);
const audio = join(dir, '.audio.wav');
ff(['-i', base, '-vn', '-ac', '1', '-ar', '16000', audio]);

// 2 · transcripción
console.log('2/4 · Escuchando el video (la primera vez baja el modelo de voz, ~1 minuto)…');
const crudas = join(dir, '.palabras-crudas.json');
try {
  execFileSync('uv', ['run', '--no-project', '--with', 'faster-whisper', 'python', join(aqui, 'transcribir.py'), audio, crudas, String(op('--modelo', 'small'))], { stdio: 'inherit' });
} catch (e) {
  console.error('\n✗ No se pudo transcribir. Revisa que uv esté instalado (corre scripts/instalar.sh).');
  process.exit(1);
}
const palabras = JSON.parse(readFileSync(crudas, 'utf8'));
if (!palabras.length) { console.error('✗ No se escuchó ninguna palabra. ¿El video tiene audio?'); process.exit(1); }

// 3 · cortes: se queda cada palabra con un margen; las pausas de más de --pausa segundos se van
const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', base]).toString());
// Se corta por el AUDIO (silencedetect), no por los tiempos de Whisper: Whisper a veces estira una palabra sobre un silencio.
let tramos;
if (op('--sin-cortes')) tramos = [[0, dur]];
else {
  const PAUSA = Number(op('--pausa', 0.35)), RUIDO = op('--ruido', '-32dB');
  // silencedetect escribe en stderr
  const log = spawnSync('ffmpeg', ['-hide_banner', '-i', audio, '-af', `silencedetect=noise=${RUIDO}:d=${PAUSA}`, '-f', 'null', '-'], { encoding: 'utf8' }).stderr || '';
  const silencios = []; let ini = null;
  for (const l of log.split('\n')) {
    const a = l.match(/silence_start: ([\d.]+)/); if (a) ini = Number(a[1]);
    const b = l.match(/silence_end: ([\d.]+)/); if (b && ini !== null) { silencios.push([ini, Number(b[1])]); ini = null; }
  }
  if (ini !== null) silencios.push([ini, dur]);
  // se deja un margen de aire a cada lado para no comerse el final ni el inicio de las palabras
  const desde = Math.max(0, palabras[0].s - 0.12), hasta = Math.min(dur, palabras[palabras.length - 1].e + 0.25);
  tramos = []; let cur = desde;
  for (const [a, b] of silencios) {
    const ca = a + 0.12, cb = b - 0.08;
    if (cb <= ca || cb <= cur || ca >= hasta) continue;
    if (ca > cur) tramos.push([cur, Math.min(ca, hasta)]);
    cur = Math.max(cur, cb);
  }
  if (cur < hasta) tramos.push([cur, hasta]);
  tramos = tramos.filter(([a, b]) => b - a > 0.08);
}
console.log(`3/4 · Cortando: ${tramos.length} tramo(s), de ${dur.toFixed(1)} s a ${tramos.reduce((s, [a, b]) => s + b - a, 0).toFixed(1)} s…`);
const filtro = tramos.map(([a, b], i) => `[0:v]trim=${a.toFixed(3)}:${b.toFixed(3)},setpts=PTS-STARTPTS[v${i}];[0:a]atrim=${a.toFixed(3)}:${b.toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st=${Math.max(0, b - a - 0.012).toFixed(3)}:d=0.012[a${i}]`).join(';')
  + ';' + tramos.map((_, i) => `[v${i}][a${i}]`).join('') + `concat=n=${tramos.length}:v=1:a=1[v][a]`;
const script = join(dir, '.cortes.txt');
writeFileSync(script, filtro);
const resto = ['-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-r', '30',
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', join(dir, 'cortado.mp4')];
// ffmpeg 7+ lee el filtro desde archivo con «-/filter_complex»; las versiones viejas, con «-filter_complex_script»
try { execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', base, '-/filter_complex', script, ...resto], { stdio: 'ignore' }); }
catch { ff(['-i', base, '-filter_complex_script', script, ...resto]); }

// 4 · tiempos de cada palabra en el video cortado
const enCortado = (t) => {
  let acum = 0;
  for (const [a, b] of tramos) { if (t <= b) return acum + Math.max(0, t - a); acum += b - a; }
  return acum;
};
const finales = palabras.map((p) => ({ w: p.w, s: +enCortado(p.s).toFixed(2), e: +enCortado(p.e).toFixed(2) }));
writeFileSync(join(dir, 'palabras.json'), JSON.stringify(finales, null, 0).replace(/},{/g, '},\n{'));

// frases para leer: se parte en cada pausa o punto
const frases = []; let cur = [];
finales.forEach((p, i) => {
  cur.push(p);
  const sig = finales[i + 1];
  if (!sig || /[.?!]$/.test(p.w) || sig.s - p.e > 0.3 || cur.length >= 8) { frases.push(cur); cur = []; }
});
writeFileSync(join(dir, 'frases.txt'), frases.map((f) => `${f[0].s.toFixed(1).padStart(5)}s  ${f.map((p) => p.w).join(' ')}`).join('\n') + '\n');
console.log(`4/4 · Listo.\nCARPETA=${dir}\n`);
console.log(readFileSync(join(dir, 'frases.txt'), 'utf8'));
