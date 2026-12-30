---
name: edicion-con-tu-video-f100k
description: >-
  Edita el video que la persona grabó (hablando a cámara) y le entrega el reel 9:16 terminado, en local y gratis:
  corta los silencios, pone el gancho de los primeros 2 segundos y le aplica uno de 5 estilos de edición —
  SUBTÍTULOS DE DISEÑO (la palabra clave enorme y los conectores chicos), SPLIT (ella arriba, titular de dos
  tamaños y pasos que se van marcando abajo), FOTOS SOBRE LA CABEZA (fotos y capturas reales de lo que nombra,
  con subtítulos chicos y quietos), TEXTO DETRÁS DE TI (cinemático: la palabra clave enorme detrás de su cuerpo)
  o NOTITAS A MANO (notas de papel con letra a mano, subrayado a pincel, flechas y polaroids reales). Usar cuando
  se diga "edita mi video", "edítame este reel", "ponle subtítulos", "hazle la edición", "quiero el estilo split /
  de fotos / de subtítulos grandes / texto detrás / notitas", "corta los silencios", o se arrastre un video
  grabado con intención de dejarlo listo para publicar.
---

# Edición con tu video

Del video crudo al reel listo para subir, en 4 pasos. Todo corre en la computadora de la persona: no sube el video a ningún lado y no gasta créditos.

**Voz:** tutea siempre, español neutro. Explica en palabras simples: la persona puede no haber abierto nunca una terminal. No le muestres comandos salvo que lo pida; córrelos tú.

## 0 · Una sola vez: revisar la computadora
```bash
bash ~/.claude/skills/edicion-con-tu-video-f100k/scripts/instalar.sh
```
Si imprime `TODO_LISTO`, sigue. Si va a usar el estilo `detras`, córrelo con `--detras`: deja bajado el recortador de silueta (~250 MB, 1 a 3 minutos, una sola vez). Si falta algo, dile qué falta y el comando exacto que imprimió el script, y espera a que lo instale (en Windows, después de instalar hay que cerrar y abrir Claude Code). No instales programas sin su permiso.

## 1 · El video y el estilo
- Pídele el video (que lo arrastre a la ventana) si no lo dio. Mejor si es vertical; si es horizontal, avísale que se recorta al centro.
- Si no dijo estilo, muéstrale los 5 en una línea cada uno y que elija:

| Estilo | Cómo se ve | Para qué video |
|---|---|---|
| `subtitulos` · Subtítulos de diseño | Ella a pantalla completa. Cada frase entra palabra por palabra; la palabra clave sale ENORME en el color de acento y los conectores chicos alrededor. | Cualquiera. El más rápido y el que más se ve «de editor». |
| `split` · Arriba y abajo | Ella en la mitad de arriba; abajo, sobre oscuro, cada frase como titular de dos tamaños (chica en itálica, la clave grande en mayúsculas) y, si hay pasos, una lista que se va marcando. En las frases de giro, ella a pantalla completa. | Explicar pasos, un método, una lista, un «cómo». |
| `fotos` · Fotos sobre la cabeza | Ella a pantalla completa; arriba de su cabeza aparecen 1 a 3 fotos o capturas reales de lo que nombra. Subtítulos chicos, quietos, a la izquierda. | Cuando nombra cosas que se pueden ver: un producto, un resultado, una app, un lugar, una persona, un antes y después. |
| `detras` · Texto detrás de ti | Ella a pantalla completa, el fondo un poco apagado y la palabra clave ENORME DETRÁS de su cuerpo: su cabeza tapa parte de las letras. Subtítulos chicos y quietos delante. | El más cinemático: frases fuertes, opinión, historia, un antes y después. Mejor con cámara quieta y ella sola en cuadro. |
| `notitas` · Notas a mano | Ella a pantalla completa; arriba y a los lados aparecen notas de papel con letra a mano, la palabra clave en marcador con un trazo de pincel abajo, flechas dibujadas y polaroids con fotos reales de lo que nombra. Nada sobre su cara. | Explicar una idea, un consejo, un «cómo», una lista corta; se ve cercano y de cuaderno. |

## 2 · Preparar (encuadre + transcripción + cortes)
```bash
node ~/.claude/skills/edicion-con-tu-video-f100k/scripts/preparar.mjs "<video>"
```
- Deja todo en una carpeta del Escritorio `edicion-<nombre>/` (la ruta sale en `CARPETA=`): `cortado.mp4`, `palabras.json` y `frases.txt`.
- Corta los silencios por el audio (pausas de más de 0,35 s). Si quedó muy apurado: `--pausa 0.6`. Si no quiere cortes: `--sin-cortes`. Si hay ruido de fondo y no corta nada: `--ruido -28dB`.
- La primera vez baja el modelo que escucha el video (1 a 2 minutos). Si la transcripción sale con errores, usa `--modelo medium` (más lento, más preciso).
- **Lee `frases.txt`** (cada frase con su segundo). Si Whisper escribió mal una palabra que va a salir en pantalla (un nombre, una marca), corrígela en `palabras.json` (solo el campo `w`, sin tocar los tiempos).

## 3 · El plan (lo decides tú, con criterio)
Escribe `<carpeta>/plan.json`. Formato completo y reglas en `referencia/plan.md`; ejemplos en `ejemplos/`.

Lo que nunca falta:
- **Gancho** de los primeros 2 s: una línea ENORME de 2 a 5 palabras + una chica, que se leen como UNA frase con sentido y dicen lo mismo que ella dice al arrancar. Negativo, polémico o con una cifra real (la línea chica en rojo si es negativo, verde si es un logro). Escribe 3 opciones, léelas en voz alta como si fueras su clienta y quédate con la más clara.
- **Claves:** 1 palabra cada 2 o 3 frases, las que cargan el sentido (el resultado, la cifra, el objeto, la palabra del CTA). Nunca un conector.
- **Letra:** una fuente de Google Fonts que vaya con el tema (`referencia/plan.md` trae una lista por tipo de negocio).
- **Estilo `fotos`:** las fotos son REALES. Las de ella (pídeselas: su producto, su local, sus resultados, capturas de su celular) y las de afuera que tú buscas y descargas (la foto real del producto o la marca que nombra, la captura real de la app, la nota de la noticia). Nunca imágenes generadas con IA ni de bancos de fotos. Guárdalas en `<carpeta>/fotos/` y ábrelas con Read antes de usarlas. Cada foto aparece justo cuando ella la nombra.
- **Estilo `detras`:** pon 1 clave por frase (aquí la clave ES el show), cortas (hasta 8 letras) y que se lean solas: el resultado, la cifra, el objeto, la palabra del CTA. El gancho se escribe al revés: la línea `chica` va ARRIBA («no edites tus videos») y la `grande` debajo, detrás de su cabeza («A MANO»). La primera vez el render recorta su silueta (unos 10 a 60 s por minuto de video según la compu).
- **Estilo `notitas`:** cada nota es la IDEA en 3 a 7 palabras, no la frase entera, con 1 palabra para `subrayar`. Una nota nueva cada 3 a 5 s, máximo 2 cosas a la vez (una a cada lado). Donde nombra algo que se ve, una `polaroid` con la foto REAL (mismas reglas que `fotos`). Arriba van las grandes (`arriba-izq`, `arriba-der`); a los lados de su cara, las chicas (`medio-izq`, `medio-der`).
- **Estilo `split`:** si dice pasos o una lista, ponla en `pasos` con el segundo exacto en que dice cada uno. Pon a pantalla completa (`completa`) las 1 o 2 frases de giro.

## 4 · Render y revisión
```bash
node ~/.claude/skills/edicion-con-tu-video-f100k/scripts/render.mjs "<carpeta>"
```
Sale `final.mp4` y `hoja.jpg` (un cuadro cada 2 s). Tarda segundos (en `detras`, la primera vez suma el recorte de su silueta).
**Abre `hoja.jpg` con Read** y revisa: ¿el gancho se lee en 1 segundo?, ¿algún texto o foto le tapa la cara?, ¿las claves son las palabras correctas?, ¿hay errores de ortografía en pantalla? Si algo falla, corrige `plan.json` y vuelve a renderizar (para mirar más rápido, `--vista` hace solo la hoja).
- Cara tapada en `fotos` → baja el final de `zona_fotos` o sube `subs_y`.
- Cara cortada en `split` → cambia `encuadre_y` (0 = desde arriba; prueba 0.05 a 0.25).
- En `detras`, la palabra no se lee (su cabeza tapa demasiado) → usa una clave más corta o sube `detras_y`; el recorte se come un brazo o deja un halo → avísale que funciona mejor con fondo despejado y cámara quieta.
- En `notitas`, una nota le tapa la cara → cámbiala de `lado` o sube `zona_notas` (p. ej. `[90, 520]`).

Entrega: la ruta de `final.mp4`, el gancho que elegiste y por qué, y pregúntale en una línea si quiere otro estilo, otro gancho u otra letra (cambiar es editar `plan.json` y renderizar de nuevo).

## Reglas de la casa (edición sin olor a IA)
- Todo entra con **corte seco**: nada rebota, tiembla ni brilla. El motor ya lo hace así; no le agregues animaciones.
- Fotos y capturas reales, nunca emojis ni íconos de relleno.
- Letra de diseño que va con el tema, con tamaños distintos en la misma frase (la clave enorme, los conectores chicos).
- Nada en los 250 px de abajo (lo tapa la interfaz de Instagram): el motor ya respeta ese margen.
