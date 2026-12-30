# plan.json · formato

Un archivo por video, en la carpeta que dejó `preparar.mjs`. Los segundos son los del video **cortado** (los de `frases.txt` y `palabras.json`).

## Campos comunes

| Campo | Qué es | Por defecto |
|---|---|---|
| `estilo` | `subtitulos`, `split`, `fotos`, `detras` o `notitas` | — (obligatorio) |
| `fuente` | Letra de diseño de la clave y del gancho (nombre exacto de Google Fonts) | `Anton` |
| `fuente_texto` | Letra de los subtítulos chicos | `Inter` |
| `acento` | Color de las claves (hex) | `#F2C94C` |
| `mayusculas` | La clave en mayúsculas | `true` |
| `gancho` | `{ "grande", "chica", "color_chica", "color_grande", "hasta" }`. `hasta` = segundos que dura (2 por defecto) | sin gancho |
| `claves` | Lista de palabras que salen en grande, tal como las dice (sin importar tildes ni mayúsculas) | `[]` |

## Solo `subtitulos`
| `subs_y` | Altura del centro del subtítulo (px de 1920) | `1300` |

## Solo `split`
| Campo | Qué es | Por defecto |
|---|---|---|
| `encuadre_y` | Desde qué altura se recorta su cara para la mitad de arriba (0 = desde arriba, 0.5 = desde la mitad) | `0.12` |
| `completa` | Momentos con ella a pantalla completa: `[[desde, hasta], …]` | `[]` |
| `pasos` | `{ "desde", "hasta", "titulo", "items": [{ "t", "texto" }] }`: cada ítem aparece en el segundo `t`; el actual va resaltado y los anteriores con ✓ | sin pasos |

## Solo `fotos`
| Campo | Qué es | Por defecto |
|---|---|---|
| `fotos` | `[{ "desde", "hasta", "imgs": ["fotos/a.jpg", …] }]`, de 1 a 3 imágenes por bloque | `[]` |
| `zona_fotos` | `[arriba, abajo]` en px: la franja donde van las fotos (sobre su cabeza) | `[110, 720]` |
| `subs_y` | Altura de la primera línea del subtítulo | `1180` |

## Solo `detras` (texto detrás de ti)
`render.mjs` recorta su silueta cuadro a cuadro (`mascara.mp4`, se hace una sola vez por video) y arma: video → palabra ENORME → ella recortada encima → subtítulos chicos delante. También mide dónde está lo más alto de su cabeza para poner la palabra justo detrás.

| Campo | Qué es | Por defecto |
|---|---|---|
| `claves` | Cada clave sale ENORME detrás de ella en el segundo exacto en que la dice y se queda hasta la siguiente (o unos 3 s). Pon 1 por frase: aquí la clave ES el show | `[]` |
| `textos_detras` | (opcional, reemplaza a `claves` para lo de atrás) `[{ "desde", "hasta", "texto" }]` para poner algo que no dice tal cual (una cifra, 2 palabras) | — |
| `fondo_oscuro` | Cuánto se apaga el fondo para que la palabra resalte (0 a 0.7; ella no se oscurece) | `0.3` |
| `detras_color` | Color de la palabra de atrás | `#FFFFFF` |
| `detras_y` | Altura (px) de la base de la palabra, si quieres moverla a mano | se calcula sola con su cabeza |
| `subs_y` | Altura de la primera línea del subtítulo | `1500` |

- Claves cortas (hasta 8 letras) se ven mejor: salen más grandes y su cabeza tapa solo una o dos letras.
- **Gancho en `detras`:** la línea `chica` va ARRIBA y delante; la `grande` debajo, enorme y detrás de su cabeza (asoma entera). Escríbelo para que se lea de arriba abajo: «no edites tus videos / A MANO», «no hornees tu bizcocho / SIN PRECALENTAR».
- Si la cámara se mueve mucho o hay otra persona atrás, el recorte puede fallar: revisa la hoja.

## Solo `notitas` (notas a mano)
| Campo | Qué es | Por defecto |
|---|---|---|
| `notas` | `[{ "desde", "hasta", "texto", "subrayar", "lado", "color", "flecha" }]`: una nota de papel con letra a mano. `subrayar` = la palabra (o 2) que sale ENORME en marcador con un trazo de pincel abajo; tiene que estar dentro de `texto` | `[]` |
| `polaroids` | `[{ "desde", "hasta", "img", "pie", "lado", "foco" }]`: una foto o captura REAL con marco de polaroid y un pie a mano. `foco` (0 a 1) = qué parte de la foto se ve si se recorta (0 = arriba) | `[]` |
| `lado` | `arriba-izq`, `arriba-der` (grandes, sobre su cabeza) · `medio-izq`, `medio-der` (chicas, a los lados de su cara, sobre los hombros) | alterna arriba |
| `color` | Papel de la nota: `amarillo`, `rosa`, `celeste`, `verde`, `blanco` | `amarillo` |
| `flecha` | Una flecha dibujada que baja desde la nota hacia ella, por el lado de afuera (nunca a la cara) | `false` |
| `zona_notas` | `[arriba, medio]` en px: dónde empiezan las notas de arriba y dónde terminan (las de `medio` van 170 px más abajo) | `[120, 600]` |
| `fuente_mano` | Letra a mano de las notas | `Caveat` (también: `Kalam`, `Gochi Hand`, `Shadows Into Light`) |
| `fuente_marcador` | Letra de marcador de la palabra subrayada y del gancho | `Permanent Marker` (también: `Rock Salt`, `Rubik Dirt`) |
| `color_subrayado` | Color del pincel | `#E5484D` |
| `subs_y` | Altura de la primera línea del subtítulo | `1480` |

- Texto de cada nota: 3 a 7 palabras, la idea, no la frase entera («antes costaba MILES de dólares»). Una nota nueva cada 3 a 5 s; nunca más de 2 cosas a la vez (una nota + una polaroid, una a cada lado).
- Cada nota o polaroid aparece justo cuando ella lo dice (mira el segundo en `palabras.json`) y se va cuando cambia de idea.
- Las fotos de las polaroids son REALES, igual que en `fotos`: guárdalas en `<carpeta>/fotos/` y ábrelas con Read antes de usarlas.
- **Gancho en `notitas`:** sale en una hoja rasgada arriba: la grande en marcador con el pincel abajo y la chica a mano debajo.

## Gancho: cómo se elige
- 2 a 5 palabras en la línea grande, sin tercera línea. Las dos líneas se leen como UNA frase («NO HORNEES / sin precalentar» sí; «HORNO PERFECTO / nunca más triste» no).
- Negativo o polémico (una orden que quita, un diagnóstico que duele, algo prohibido) o una cifra real.
- Habla de la clienta (tú), no de quien graba (yo).
- Lleva al menos una palabra del video (la del CTA o la cifra) y dice lo mismo que la primera frase hablada.
- `color_chica`: `#E5484D` si es negativo, `#3DBE5A` si es un logro; si no, el acento.

## Letra por tipo de negocio (todas de Google Fonts)
| Tema | Fuente |
|---|---|
| Directo, fuerte, ventas, deporte | `Anton`, `Bebas Neue`, `Oswald` |
| Belleza, moda, bienestar | `DM Serif Display`, `Playfair Display`, `Fraunces` |
| Comida, repostería, manualidades | `Caprasimo`, `Lilita One`, `Fraunces` |
| Tecnología, finanzas, datos | `Archivo Black`, `Space Grotesk`, `Sora` |
| Niños, educación, juego | `Baloo 2`, `Fredoka`, `Lilita One` |

Si la letra no carga, el render avisa `⚠ no cargó la fuente`: revisa el nombre exacto en fonts.google.com.
