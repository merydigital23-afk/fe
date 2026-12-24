---
name: carrusel-viral-formula100k
description: >
  Skill especializada en crear carruseles virales de Instagram completos. Activar SIEMPRE que alguien pida: crear un carrusel, diseñar slides, convertir un reel en carrusel, hacer un post de varias diapositivas, estructurar un carrusel, guionizar slides, o cualquier solicitud relacionada con crear contenido en formato carrusel para Instagram. También activar cuando digan "hazme un carrusel", "convierte esto en carrusel", "quiero hacer slides", "estructura mis diapositivas" o cualquier variación que implique producir un carrusel completo slide por slide. Conoce los 35 formatos de carrusel del recetario de FÓRMULA 100K (F01–F20 y G01–G15: frase partida, tier list, checklist, libreta, garabatos sobre tu foto, chat, antes/después…) y elige uno por objetivo. Esta skill investiga referencias virales reales, entrega el guion completo con diseño, pide a la persona SUS fotos, diseña las slides en HTML con Claude y las exporta en PNG listos para subir a Instagram. No usa Canva ni genera imágenes con IA.
---

## 🧭 ANCLAJE DE RUBRO (leer PRIMERO — manda sobre cualquier ejemplo de esta skill)

Esta skill enseña un **método**. El método es agnóstico de industria: sirve igual para
formulación cosmética, nutrición, repostería, fisioterapia, finanzas o jabonería.
Los ejemplos escritos aquí abajo son ilustraciones **del método**, nunca del tema.

**Antes de escribir nada:**

1. Identifica el **RUBRO real** de la persona (léelo de su Segundo Cerebro, de su perfil o
   pregúntaselo en una línea si no está claro). Decláralo: *"Rubro: ___"*.
2. Todos los ejemplos, analogías, comparaciones, objeciones, métricas y vocabulario salen
   de **ESE** rubro.
3. Si el rubro **no** es marketing, redes sociales, creación de contenido, ventas online o
   negocios digitales → queda **PROHIBIDO** el vocabulario de ese mundo (reels, algoritmo,
   embudo, lead magnet, engagement, "publicar sin vender", "clientes de alto ticket",
   "escalar tu negocio", "posicionarte como referente"), salvo que la persona lo escriba primero.
4. Si el rubro es **técnico, científico o de oficio**: NO borres el tecnicismo para
   "simplificar". Úsalo y **tradúcelo en su primera mención**. El término preciso ES la
   autoridad de esa creadora; quitarlo borra justo lo que la diferencia.
5. Si no tienes datos suficientes del negocio, dilo y usa marcadores explícitos
   (`[TU OFERTA]`, `[TU RESULTADO]`). **Nunca asumas que el rubro es marketing.**

**El método viaja, el rubro no.** El mismo molde, vestido con rubros distintos:

| Rubro | El mismo molde |
|---|---|
| Cocina | "Así es mi cena favorita para no dormir con el azúcar alta." |
| Relaciones | "5 señales de que estás forzando una relación que ya no funciona." |
| Finanzas | "La principal causa de un divorcio no es una infidelidad." |
| Formulación cosmética | "El conservante decide si tu crema dura tres meses o te da una infección. No el aceite." |
| Jabonería | "Si tu jabón se pone blando a los dos días, no fue el aceite. Fue la sosa." |
| Fisioterapia | "Ese dolor de rodilla al bajar escaleras casi nunca nace en la rodilla." |
| Repostería | "Tu bizcocho se hunde en el centro por la temperatura, no por la harina." |
| Jardinería | "Tu planta no se está muriendo de sed. Se está ahogando." |

Mismo molde en todos; ninguno menciona reels ni embudos. Haz exactamente eso.

---

# Skill: Carrusel Viral — FORMULA 100K

Esta skill transforma una idea o guion en un carrusel de Instagram completamente guionizado, diseñado y construido. El proceso incluye investigación de ganchos virales reales, guion slide por slide con especificaciones de diseño, y fabricación de las slides en **HTML con Claude** (texto perfecto, gratis) usando **las fotos que te da la persona**, exportadas a PNG con `carrusel-formatos-f100k`.

> **Reglas de este paquete (mandan sobre todo lo demás):**
> - **Nada de Canva.** Ni link de Canva, ni instrucciones para armarlo en Canva, ni conector de Canva.
> - **Nada de imágenes generadas con IA** (Gemini, Nano Banana, Higgsfield, bancos de fotos). Las imágenes son **fotos reales de la persona** o no hay imagen: la slide se resuelve con tipografía, color, formas o emojis dibujados en HTML.
> - Todo se fabrica en HTML y se exporta a PNG en la computadora de la persona.

---

## PASO 0 — Cargar Perfil Visual de Marca

Este paso se ejecuta SIEMPRE, al principio de cada sesión. El perfil visual garantiza que todos los carruseles tengan coherencia de marca.

### 0.1 — Verificar si existe un perfil configurado

Lee el archivo `references/design_profile.md`.

**Si el archivo contiene `[PERFIL NO CONFIGURADO]` o está vacío:**
→ Ir al PASO 0.2 para hacer el setup inicial

**Si el archivo contiene un perfil completo con datos reales:**
→ Cargar el perfil en memoria y usarlo como base visual para todo el carrusel
→ Confirmar en un mensaje breve: *"✓ Perfil de marca cargado: [nombre de marca]."*
→ Ir directamente al PASO 0.5 para obtener la idea

---

### 0.2 — Setup inicial de marca (solo cuando no hay perfil)

Explicar al usuario:

> "Para crear carruseles con tu estilo visual consistente, necesito conocer tu identidad de marca. Tienes dos opciones:
>
> **Opción A — Compartir referencias visuales** *(recomendada)*
> Sube 1-3 screenshots de carruseles que representen tu estilo (pueden ser tuyos o de inspiración). Analizaré los colores, tipografía, layout y jerarquía visual.
>
> **Opción B — Describir tu marca**
> Responde estas preguntas:
> 1. ¿Nombre de tu marca/cuenta de Instagram?
> 2. ¿Colores de marca? (hex codes o descripción: azul marino, naranja, etc.)
> 3. ¿Tipografías? (si no las sabes: ¿bold/moderna/manuscrita/clásica?)
> 4. ¿Cómo describes tu estilo visual? (minimalista, colorido, profesional, vibrante…)
> 5. ¿Usas algún elemento visual fijo? (marcos, líneas, emojis recurrentes, íconos)"

Esperar la respuesta del usuario antes de continuar.

---

### 0.3 — Analizar referencia y generar el perfil

**Si el usuario compartió imágenes:**

Analiza cada imagen y extrae:

**JERARQUÍA VISUAL**
- Tamaño relativo de títulos vs. cuerpo de texto
- Posición del elemento principal (centrado / izquierda / arriba)
- Densidad de información por slide (minimalista / moderado / denso)
- Uso de espacio en blanco
- Orden de lectura: ¿cómo se mueve el ojo a través del slide?

**CONSISTENCIA DE MARCA**
- Paleta de colores: identifica los 3-5 colores principales, estima hex codes
- Tipografías: fuente de títulos y fuente de cuerpo (o estilo si no se puede identificar)
- Iconografía: flat / outline / ilustración / emoji / ninguno
- Tratamiento de imágenes: full bleed / con marco / circular / sin imágenes
- Tono visual: formal / casual / premium / accesible / energético

**PATRONES DE LAYOUT**
- ¿Texto centrado / izquierda / derecha?
- ¿Fondo sólido / gradiente / imagen / textura?
- ¿Elementos decorativos fijos? (líneas, formas geométricas, bordes)

**Si el usuario respondió las preguntas:**
Completa el perfil usando sus respuestas, estimando valores faltantes según el estilo descrito.

---

### 0.4 — Generar y confirmar el Perfil Visual de Marca

Genera el perfil con este formato exacto:

```
# Perfil Visual de Marca — [Nombre de Marca]

## Identidad Visual
- Nombre de marca: [nombre]
- Estilo general: [minimalista / vibrante / profesional / casual / premium]
- Tono visual: [descripción en 1-2 oraciones]

## Paleta de Colores
- Color primario: #[hex] — [uso: "fondo principal"]
- Color secundario: #[hex] — [uso: "acentos, CTAs"]
- Color de énfasis: #[hex] — [uso: "palabras clave, highlights"]
- Color de fondo slides interiores: #[hex]
- Color de texto principal: #[hex]

## Tipografía
- Fuente de títulos: [nombre] — tamaño sugerido Slide 1: [X]px
- Fuente de cuerpo: [nombre] — tamaño sugerido slides interiores: [X]px
- Estilo tipográfico: [CAPS / title case / bold / italic / regular]

## Layout Base
- Orientación preferida: [texto centrado / texto izquierda / texto derecha]
- Fondo slides interiores: [color sólido / gradiente / textura]
- Uso de imágenes: [sí — estilo [X] / solo en Slide 1 / no]
- Elementos decorativos: [ninguno / líneas / formas / marcos / descripción]

## Jerarquía Visual
- Estructura del Slide 1 (gancho): [imagen grande + texto superpuesto / texto dominante / 50/50]
- Elemento de énfasis para palabras clave: [subrayado / círculo / highlight / bold / color diferente]
- CTA visual: [texto bold / color de énfasis / flecha / botón]

## Prompt de Diseño (HTML)
"Carrusel Instagram [nombre de marca]: fondo [color + hex], títulos en [fuente] [tamaño]px [color + hex], cuerpo en [fuente] [tamaño]px [color + hex], palabras clave en [color de énfasis + hex], layout [descripción], elementos decorativos: [descripción]. Estilo: [3 adjetivos que describan el look]."
```

Presenta el perfil al usuario y pregunta:
> "¿Está correcto o quieres ajustar algo? Una vez confirmado, usaré este perfil para todos tus carruseles."

Aplica los ajustes que pida.

Luego dile:
> "Para guardar este perfil para sesiones futuras, cópialo y reemplaza el contenido de `references/design_profile.md` en tu skill. Así no tendrás que configurarlo de nuevo."

---

### 0.5 — Obtener la idea o guion + preferencia de producción

Si el usuario ya proporcionó su idea o guion junto con la solicitud inicial, úsala directamente.

Si no la proporcionó, pregunta:
> "¿Cuál es la idea o guion que quieres convertir en carrusel? Puedes pegar el texto de un reel, describir el tema en 1-2 oraciones, o darme el mensaje central que quieres comunicar."

### 0.6 — Pedir SUS fotos

**Siempre pedir esto**, ya sea que la idea haya venido en el mensaje inicial o no:

> "Tu carrusel se ve mil veces mejor con fotos tuyas de verdad: tu cara, tu producto, tu local, tu proceso, un antes y después. Crea una carpeta llamada `fotos` y arrastra ahí 3 a 6 fotos (o arrástralas directo a esta ventana). Si hoy no tienes, no pasa nada: lo diseño solo con letra y color."

- Cuando elijas el formato (PASO 3), dile **cuántas fotos necesita y de qué tipo** (ej. «1 foto tuya mirando a cámara para la portada, 2 de tu producto»).
- **Mira cada foto con Read antes de usarla**: elige la que mejor sostiene el gancho, fíjate dónde está la cara para que el texto no la tape.
- Si falta una foto que el formato necesita, **pídesela**. Si no la tiene: propone un formato que no lleve fotos, o resuelve esa slide con tipografía. **Nunca inventes ni generes una foto.**

---

## PASO 1 — Analizar el input

Antes de hacer cualquier investigación, extrae los siguientes elementos del input recibido:

1. **Tema central** — ¿de qué trata exactamente?
2. **Audiencia objetivo** — ¿a quién le habla? (creadores, emprendedores, coaches, etc.)
3. **Mensaje clave** — ¿cuál es la única cosa que el lector debe recordar?
4. **Objetivo del carrusel** — qué debe hacer la persona al terminar de deslizar: guardar, comentar, compartir, seguir, conectar o comprar. Si no está claro, pregúntalo en UNA línea: decide el formato del PASO 3
5. **Potencial de gancho** — ¿hay curiosity gap, dato sorprendente, promesa concreta o controversia?

---

## PASO 2 — Investigar referencias virales

**Este paso es obligatorio.** No se entrega el guion sin haber investigado primero.

### 2.1 — Buscar en TikTok (MCP preferido) e Instagram

**Opción A — TikTok MCP (davibauer/tiktok-mcp):**
Si el MCP `davibauer/tiktok-mcp` está disponible en el entorno, úsalo primero. Herramientas disponibles:

```
# Buscar videos virales por tema
search_videos(query="[tema] [nicho]", count=10)

# Buscar por hashtag específico del nicho
search_videos(query="#[hashtag_relevante]", count=10)

# Buscar tendencias actuales en el nicho
search_videos(query="[tema] tips estrategia", count=10)
```

De los resultados del MCP, extrae:
- `play_count` / `digg_count` (likes) — filtra solo los que superan 100K vistas
- `desc` (descripción/gancho) — copia los primeros 15 palabras de los más virales
- `author.nickname` — nota qué cuentas dominan el tema
- `create_time` — prioriza contenido de los últimos 90 días

**Opción B — WebSearch (fallback si el MCP no está disponible):**

```
Búsquedas a realizar:
- "[tema] carrusel viral Instagram 2024 2025"
- "[tema] tiktok viral [mes actual] millones vistas"
- "[tema] instagram carousel hook viral"
- "site:tiktok.com [tema palabras clave]"
```

Busca al menos 3-5 referencias con evidencia de viralidad (millones de vistas, alto engagement).

**Nota:** Siempre intenta el MCP primero. Solo cae a WebSearch si el MCP lanza error de conexión o no está instalado.

### 2.2 — Extraer patrones del gancho

De los resultados encontrados (MCP o WebSearch), identifica:
- ¿Qué formato de gancho se repite en los más virales? (pregunta, dato, afirmación fuerte, antes/después)
- ¿Qué palabras o frases exactas aparecen en los títulos más virales?
- ¿Qué emoción dispara el primer slide? (curiosidad, miedo, esperanza, sorpresa, identificación)
- ¿Cuántas diapositivas usan los más virales?

### 2.3 — Validar el gancho del usuario

Compara la idea del usuario con los patrones encontrados:
- ¿El gancho propuesto genera suficiente curiosity gap?
- ¿Es específico y concreto (números, situaciones, promesas reales)?
- Si el gancho original no está validado por referencias virales, propone uno mejorado basado en lo encontrado

---

## PASO 3 — Elegir el FORMATO (uno de los 35) y la estructura

**Lee `references/formatos-carrusel-35.md`**: los 35 formatos del recetario de FÓRMULA 100K con su objetivo, mecánica y soporte. No inventes un «tipo» si uno de los 35 ya lo cubre.

1. **Formato** — cruza el objetivo del PASO 1 con los patrones virales del PASO 2:
   - Si las referencias del nicho repiten una mecánica que coincide con una ficha (ej. todas son tier lists → **F17**), usa esa ficha.
   - Si no, propón **3 fichas** del objetivo, cada una con 1 línea de por qué, y deja elegir.
   - Si la persona ya nombró un formato («carrusel en libreta», «checklist», «tipo chat», «garabatos sobre mi foto», «F07»), úsalo directo.

   | Objetivo | Primero se proponen | También |
   |---|---|---|
   | Guardado | F07 chuleta · G01 checklist · G05 recursos | F18, F04, G06 glosario, G13 de A a B |
   | Comentario | F17 tier list · G03 qué tipo eres · G08 molde | F08, F14, G12 confesión, G10 frases |
   | Compartido | F01 causa y consecuencia · G10 frases · G06 glosario | F19 mapa |
   | Seguidor | F10 anáfora · F13 garabatos (post fijado) · F07 | F06 |
   | Conexión | F11 historia de origen · G11 errores propios · G12 confesión | F12 |
   | Venta | G07 caso de estudio · G14 antes/después · G15 FAQ en chat | F11, F20, F09 |
   | Autoridad / actualidad | G02 noticia · G04 lo que nadie te dice | F14 hot take |

   Ninguna encaja de verdad → dilo y usa la arquitectura simple (gancho → 3-5 puntos → cierre con CTA).
2. **Anatomía** — con la ficha elegida, abre su bloque en `~/.claude/skills/carrusel-formatos-f100k/references/catalogo.md` (`### <ID> · `) y respeta su anatomía slide por slide, su prompt de guion y su **error típico**. El número de slides lo manda la ficha (F17 puede ser 1 sola; F07, 2); si la ficha no lo fija: mínimo 5, máximo 10.
3. **CTA final** — específico y accionable ("Comenta X", "Guarda esto", "Envía a alguien que...")

**Fabricación según el formato:** el guion lo entregas aquí (PASO 4). Los PNG se fabrican en el PASO 5 con `carrusel-formatos-f100k` (plantillas split / papel / datos / garabato o HTML libre), siempre en **motor A: fotos de la persona + HTML**. Ignora la columna «Nano Banana» y cualquier «Motor B/C» del índice: en este paquete no se generan imágenes.

---

## PASO 4 — Entregar el guion completo slide por slide

Para cada slide, entrega exactamente este formato:

```
---
### SLIDE [N] — [Nombre del slide]

**TEXTO PRINCIPAL:**
[El texto exacto que va en el slide — máximo 40-60 palabras]

**DISEÑO:**
*(Usar los valores del Perfil Visual de Marca cargado en PASO 0. Si no hay perfil, usar valores por defecto: Bebas Neue para títulos, Garet para cuerpo, fondo negro/blanco, acento naranja.)*
- Tipografía: [Fuente de títulos del perfil + tamaño sugerido / Fuente de cuerpo del perfil]
- Elemento de énfasis: [Elemento de énfasis del perfil: subrayado / círculo / highlight / bold]
- Layout: [Layout base del perfil: texto centrado / izquierda / derecha]
- Color de fondo: [Color de fondo del perfil para slides interiores]
- Color de texto: [Color de texto del perfil]
- Color de énfasis: [Color de énfasis del perfil para palabras clave]
- Emoji: [cuál y dónde según el estilo del perfil, o "ninguno"]

**FOTO:**
[Qué foto de la persona va aquí (ej. `fotos/foto-2.jpg`) y dónde queda la cara, o "sin foto: solo tipografía"]
---
```

**Reglas de escritura del guion:**

- **Slide 1 (gancho) tiene estructura fija e inamovible:**
  - La imagen (una **foto real de la persona**) ocupa el **60% superior o central** del slide. Sin foto → el gancho ocupa el slide entero en letra grande
  - El texto ocupa el **40% restante** (franja inferior o superpuesto sobre la imagen)
  - El texto es mínimo: **máximo 6-8 palabras** — solo el gancho principal, sin subtítulo ni cuerpo de texto
  - @usuario siempre visible, pequeño, en la parte superior
  - Layout visual obligatorio:
  ```
  ┌─────────────────────────────┐
  │   @usuario  (pequeño, top)  │
  │                             │
  │        IMAGEN               │
  │      (60% del slide)        │
  │                             │
  │─────────────────────────────│
  │  GANCHO EN 1-2 LÍNEAS       │  ← máx. 6-8 palabras, tipografía grande
  │                         →   │
  └─────────────────────────────┘
  ```

- **Slides interiores (2 en adelante): texto sobre el fondo del perfil de marca**, salvo que la ficha pida foto. Una idea, letra grande, nada de grillas de íconos de relleno.

- Cada slide tiene UNA sola idea
- El texto debe leer solo, sin depender de la imagen
- Progresión lógica: cada slide hace querer ver el siguiente
- Slide final siempre termina con CTA específico y directo

---

## PASO 5 — Fabricar las slides en HTML y exportar PNG

**Espera el OK del guion antes de fabricar.** Luego invoca `carrusel-formatos-f100k` con: la ficha elegida + el guion aprobado + el Perfil Visual de Marca + las rutas de las fotos.

1. Crea la carpeta de la pieza (por defecto `~/Documents/CARRUSELES/<fecha>_<tema>/`) y copia ahí las fotos que vas a usar.
2. Arma las slides en HTML (plantilla de la ficha o HTML libre) a **1080 × 1350 px**, con los colores y letras del perfil.
3. La primera vez, si falta `puppeteer-core`: corre `npm install` dentro de `~/.claude/skills/carrusel-formatos-f100k` (usa su Google Chrome). Si no tiene Node.js, díselo en una línea y abre el `carrusel.html` en Chrome para que lo vea igual.
4. Exporta con `build.js` → `slide-01.png`, `slide-02.png`…
5. **Mira cada PNG con Read** antes de entregar: texto cortado, tildes y eñes, cara tapada por el texto, contraste.
6. Entrega las rutas de los PNG y dile: «Súbelos a Instagram en este orden como carrusel».

Para cambiar algo («la letra más grande», «otra foto en la portada») edita el HTML y vuelve a exportar: no rehagas el guion.

---

## PASO 6 — Entregar caption para el post

Después de los slides, entrega también el caption optimizado:

```
**CAPTION SUGERIDO:**
[Primera línea = gancho — igual o derivado del Slide 1]
[2-3 líneas de contexto o promesa]
[CTA específico]
.
.
.
[3-5 hashtags de nicho]
```

**Reglas del caption:**
- Primera línea visible sin "ver más": debe funcionar como gancho
- Máximo 1,500 caracteres para carruseles educativos
- Emojis al inicio de líneas, no en medio de oraciones
- CTA que refuerce el del último slide

---

## PASO 7 — Resumen ejecutivo de producción

Al final, entrega un resumen de acciones para que el usuario pueda producir de inmediato:

```
## ✅ CHECKLIST DE PRODUCCIÓN

**Fotos:**
- [ ] Fotos tuyas en la carpeta `fotos` (o slides resueltas con tipografía)

**Slides (1080 × 1350 px, en PNG):**
- [ ] Slide 1: [foto usada] + texto [TÍTULO] en fuente de títulos del perfil
- [ ] Slide 2: [descripción breve]
- [ ] Slide 3: [descripción breve]
- [ ] ... (un punto por slide)
- [ ] Slide final: CTA con fondo [color]

**Para publicar:**
- [ ] PNG listos en `[carpeta]` (súbelos en orden)
- [ ] Caption listo arriba
- [ ] Agregar música en Instagram (opcional pero aumenta alcance)
- [ ] Publicar en horario óptimo (Martes/Jueves 9am o 6pm)
```

---

## PASO 8 — Generar calendario de contenido (30 días)

Después de entregar el carrusel completo, genera automáticamente un calendario de publicación de 30 días que extiende el contenido del carrusel a múltiples formatos y fechas.

### 8.1 — Principio base

El carrusel recién creado es la pieza ancla. A partir de él, se derivan:
- **Reels cortos** — cada slide interior puede convertirse en un reel de 15-30 segundos
- **Stories** — 3-5 historias que teasean el carrusel antes de publicarlo
- **Carruseles de seguimiento** — un segundo carrusel que profundiza en el punto más comentado
- **Post de texto** — reflexión personal relacionada con el tema del carrusel

### 8.2 — Formato del calendario

Entrega el calendario en esta tabla:

```
## 📅 CALENDARIO DE CONTENIDO — 30 DÍAS

**Semana 1 — Lanzamiento**
| Día | Formato | Tema/Gancho | Plataforma | Hora sugerida |
|---|---|---|---|---|
| Día 1 | Carrusel | [Gancho del carrusel recién creado] | Instagram | Mar/Jue 9am o 6pm |
| Día 2 | Story x3 | Teaser de los 3 puntos clave del carrusel | Instagram Stories | 10am |
| Día 3 | Reel 30s | [El tip más accionable del carrusel en formato reel] | Instagram / TikTok | 6pm |
| Día 5 | Post texto | Reflexión personal sobre [tema del carrusel] | Instagram | 12pm |
| Día 7 | Story encuesta | "¿Cuál de estos puntos te resultó más útil?" | Instagram Stories | 11am |

**Semana 2 — Profundización**
| Día | Formato | Tema/Gancho | Plataforma | Hora sugerida |
| Día 10 | Reel 60s | Desarrolla el punto #[N más importante] del carrusel | Instagram / TikTok | 6pm |
| Día 12 | Carrusel 2 | [Tema derivado — el punto que más generó preguntas] | Instagram | 9am |
| Día 14 | Story detrás | "El proceso de crear este contenido" | Instagram Stories | 3pm |

**Semana 3 — Engagement y repurpose**
| Día | Formato | Tema/Gancho | Plataforma | Hora sugerida |
| Día 17 | Reel 15s | Hook de una sola línea del carrusel con texto animado | TikTok / Reels | 6pm |
| Día 19 | Post Q&A | Responde las preguntas más frecuentes del carrusel | Instagram | 9am |
| Día 21 | Carrusel mini | Versión de 5 slides con resumen del carrusel original | Instagram | 6pm |

**Semana 4 — Cierre y próxima pieza**
| Día | Formato | Tema/Gancho | Plataforma | Hora sugerida |
| Día 24 | Reel detrás | Resultados y métricas del carrusel (si hay datos) | Instagram / TikTok | 6pm |
| Día 28 | Story serie | Serie de 5 stories con cada punto del carrusel (1/día) | Instagram Stories | 10am |
| Día 30 | Carrusel nuevo | [Nueva idea derivada de la conversación generada] | Instagram | 9am |
```

### 8.3 — Personalizar el calendario

Antes de entregarlo, reemplaza todos los placeholders `[...]` con:
- El gancho real del carrusel que acabas de crear
- Los 3 puntos más fuertes del carrusel como piezas individuales
- Una idea de carrusel de seguimiento basada en el tema

### 8.4 — Nota de uso

Incluye siempre este bloque al final del calendario:

```
💡 **Cómo usar este calendario:**
- Graba los reels en un solo día de producción (batch)
- Crea las stories como extensión natural del carrusel
- El Día 30 ya tiene lista la siguiente idea — el ciclo nunca para
- Ajusta horarios según tus analytics de Instagram (Insights → Audiencia → Horas activas)
```

---

## CRITERIOS DE CALIDAD

Antes de entregar, verifica:

- [ ] ¿Se eligió uno de los 35 formatos (o se dijo por qué ninguno encaja) y se respeta su anatomía y su error típico?
- [ ] ¿El gancho genera curiosity gap real? ¿Hay una razón urgente para deslizar?
- [ ] ¿El gancho está validado por al menos 1-2 referencias virales encontradas en investigación?
- [ ] ¿Cada slide tiene UNA sola idea?
- [ ] ¿El texto de cada slide funciona sin la imagen?
- [ ] ¿Se pidieron las fotos, se miraron y ninguna foto fue inventada o generada con IA?
- [ ] ¿Los PNG están exportados y los miraste uno por uno?
- [ ] ¿El CTA final es específico (pide una acción concreta, no genérica)?
- [ ] ¿El caption tiene la primera línea como gancho independiente?

---

## NOTAS IMPORTANTES

- **La investigación no es opcional.** Un gancho sin validación viral es una apuesta ciega. Siempre busca referencias antes de proponer el gancho final.
- **El Slide 1 vale el 80% del carrusel.** Si el gancho no detiene el scroll, nadie ve el resto. Invertir el mayor tiempo de diseño en esta diapositiva.
- **Imágenes = fotos de la persona.** Nada de Canva ni de imágenes generadas con IA. Sin foto, la slide se resuelve con tipografía.
- **Slides interiores = simples.** Tipografía sobre el fondo del perfil de marca. NO sobreproducir — los slides interiores son para comunicar, no para impresionar visualmente.
- **TikTok MCP:** Si `davibauer/tiktok-mcp` está disponible, úsalo en PASO 2 para obtener datos de engagement reales. Si no, WebSearch es válido como fallback.
- **Si el input es un guion de reel:** identifica el gancho verbal del reel (los primeros 3 segundos) y conviértelo en gancho visual del Slide 1. El resto del guion se distribuye en slides interiores.
- **El calendario (PASO 8) es automático** — se entrega siempre después del guion, sin que el usuario lo pida. Es parte del entregable estándar.
- **El Perfil Visual (PASO 0) se verifica en cada sesión.** Si `references/design_profile.md` tiene el placeholder `[PERFIL NO CONFIGURADO]`, disparar el setup. Si tiene contenido real, cargarlo sin preguntar nada y continuar.
- **Leer siempre** `references/design_profile.md` al inicio de cada sesión (el sistema visual de la marca vive ahí) y `references/formatos-carrusel-35.md` en el PASO 3 (los 35 formatos; se regenera desde el recetario, no se edita a mano).
