---
name: carrusel-formatos-f100k
description: >-
  Router del catálogo de 35 formatos de carrusel de FÓRMULA 100K (20 fichas F + 15 fichas G) más 3 plantillas ya diseñadas (N01 paso a paso con mockups, N02 opinión pintada a mano, N03 hecho con IA en 3D). Elige el formato por objetivo, escribe el guion con el prompt de la ficha, fija el visual detallado y la referencia anclada, y lo fabrica en HTML con Claude (plantillas propias o HTML libre) usando las fotos reales de la persona (y, en noticias, las fotos reales de la noticia que busca y descarga de la web), exportado a PNG. No usa Canva ni genera imágenes con IA. Usar cuando se diga "qué formato de carrusel uso", "catálogo de formatos de carrusel", "hazme un carrusel tipo [ficha]", "carrusel en libreta", "carrusel frase partida", "carrusel tier list", "chuleta en lapicero", "carrusel checklist", "carrusel glosario", "carrusel de noticias", "qué tipo de X eres", "lo que nadie te dice", "carrusel swipe", "carrusel molde/plantilla", "carrusel antes y después", "carrusel tipo chat", "garabatos sobre mi foto", "dame el prompt para hacerlo en Gemini/ChatGPT", "carrusel estilo bento/recibo/periódico/terminal".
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

# Carrusel por formatos · FÓRMULA 100K

Convierte un tema en un carrusel terminado eligiendo **una ficha** y girando 3 perillas:
**MECÁNICA** (qué hace con la atención) → **SOPORTE** (dónde vive el texto) → **MOTOR** (con qué se fabrica).

> **Reglas de este paquete (mandan sobre el catálogo y las referencias):**
> - **Un solo motor: fotos de la persona + HTML.** Nada de Canva, Gemini, Nano Banana, Higgsfield ni bancos de fotos.
> - **Todo lo fabrica esta skill** (plantilla o HTML libre). Si el catálogo dice «Skill:» o «Fabrica:» con otra skill (`banana`, `carrusel-render-formula100k`, `clonador-carrusel-formula100k`, `higgsfield-carrusel-generador`, etc.), ignóralo: esas skills no vienen en este paquete.
> - **Pide las fotos antes de diseñar**: cuántas y de qué tipo. Si no tiene una, esa slide va con tipografía, formas o emojis dibujados en HTML. Nunca inventes una foto.
> - **Excepción · fotos reales de la web:** si el carrusel habla de algo de afuera (una noticia, una marca, una herramienta, una persona pública), **búscalas y descárgalas tú**: la imagen de la nota, la cara real de quien protagoniza, el logo oficial, la captura real de la función. Nunca generadas con IA, nunca de bancos de fotos. La G02 (noticia) siempre va así: sigue `references/noticia.md`.

## ⭐ Plantillas listas (N01–N03): el camino más bonito y más rápido
Tres carruseles que ya vienen DISEÑADOS en `plantillas/`. Aquí no se diseña desde cero: copia la carpeta de la plantilla a la carpeta nueva del carrusel y cambia SOLO textos, datos, paleta e imágenes. Antes de empezar, **lee el `GUIA.md` de esa carpeta** (qué fotos pedir, cómo se llena y cómo se exporta).

| Ficha | Carpeta | Objetivo | Qué es |
|---|---|---|---|
| N01 · Paso a paso con mockups | `plantillas/paso-a-paso/` | Guardado | Tutorial de 7 slides: su foto recortada delante de un mockup real, «Paso #N» con algo copiable (tabla, calendario, mapa de temas) y cierre con caja de comentario. |
| N02 · Opinión pintada a mano | `plantillas/pintado-opinion/` | Comentario | 9 slides: su foto real con letras a mano, fondos pintados, su prueba real (captura y cifras) y cierre con su foto señalando. |
| N03 · Hecho con IA, en 3D | `plantillas/3d-hecho-con-ia/` | Venta | 6 slides con objetos 3D ya hechos en `img/` (no se instala Blender), capas, tablets con sus trabajos reales y cierre gigante. |

Si piden «paso a paso», «tutorial», «opinión», «hecho con IA» o «3D», propón primero estas. Exporta con `node <esta skill>/export.js <ruta>/carrusel.html --width 1080 --height 1350 --scale 2` (o `build.js`).

## Fuentes (léelas, no las copies en esta skill)
| Archivo | Qué trae |
|---|---|
| `references/catalogo.md` | Las **35 fichas**: F01–F20 (referencias miradas) y G01–G15. Mecánicas M1–M27, soportes S1–S28, anatomía, error típico, **prompt de guion**, quién lo fabrica, y la auditoría de cobertura. |
| `references/prompts-por-plataforma.md` | Por ficha: **referencia** (link al post real), **visual detallado** (paleta hex, tipografía, composición por slide) y prompts para Claude Code · HTML en cualquier chat · Gemini · ChatGPT, con variantes A/B/C. GENERADO desde `visual.json`. |
| `references/grimorio-carruseles.md` | Anatomía completa de los 17 carruseles del Grimorio (G01–G13 + 4 alias). GENERADO por `scripts/sincronizar-grimorio.mjs`. |
| `references/estilos-guia-maestra.md` | Los 25 estilos visuales con su prompt HTML (pieles y soportes S17–S28). |
| `references/plantillas.md` | Formato de `spec.json` de las plantillas y contrato del HTML libre. |
| `references/noticia.md` | **G02 · carrusel de noticia**: cómo buscar la noticia, el guion claro y aplicado, cómo bajar las fotos reales (og:image, Wikimedia Commons, capturas) y el diseño. Manda sobre el catálogo para la G02. |

Los archivos de `references/` los mantiene el equipo de FÓRMULA 100K y llegan con cada actualización del paquete: no los edites.

**Voz:** tuteo siempre (tú, tienes, sube, comenta). Nunca voseo, tampoco en los textos de las slides.

---

## Flujo

### 1. Formato
- Si piden una ficha ("tier list", "F07", "tipo chat") → esa ficha.
- Si NO dicen formato → pregunta UNA cosa: **¿qué quieres que haga este carrusel?** y propón **3 fichas** con 1 línea de por qué y su referencia.

| Objetivo | Primero se proponen | También |
|---|---|---|
| Guardado | N01 paso a paso · G01 checklist · G05 recursos | F18, F04, G06 glosario, G13 de A a B |
| Comentario | N02 opinión pintada · F17 tier list · G08 molde | F08, F14, G12 confesión, G10 frases |
| Compartido | F01 causa y consecuencia · G10 frases · G06 glosario | F19 mapa |
| Tiempo de permanencia | G09 swipe-reveal · F20 collage | G04 lo que nadie te dice |
| Seguidor | F07 (slide de seguir) · F10 anáfora · F13 garabatos (post fijado) | F06 |
| Conexión | F11 historia con edades · G11 errores propios · G12 confesión | F12 |
| Venta | N03 hecho con IA en 3D · G07 caso de estudio · G15 FAQ en chat | F11, F20, F09 |
| Autoridad / actualidad | G02 noticia · G04 lo que nadie te dice | F14 hot take |

### 2. Guion
Usa el **prompt de guion** de la ficha (catálogo) con el tema, el nicho y la voz. Respeta la anatomía y evita el error típico.
Si falta un dato real (cifra, caso, historia, pregunta de DM) → pregúntalo. No inventes cifras, casos ni testimonios.
Entrega el guion como tabla slide por slide y **espera el OK** antes de producir.

### 3. Fotos
**G02 (noticia) o cualquier tema de afuera:** las fotos las buscas y descargas tú (`references/noticia.md`, paso 3). Ábrelas con Read antes de usarlas y anota la fuente de cada una en `img/FUENTES.md`.

Para el resto: antes de diseñar dile **cuántas fotos necesita el formato y de qué tipo** (su cara, su producto, su local, un antes y después) y pídele que las meta en una carpeta `fotos` o las arrastre a la ventana. Míralas con Read. Si no tiene, ofrece una ficha que no lleve fotos o resuelve esas slides con tipografía.

### 4. Motor
Siempre **A · Fotos + HTML** (gratis, texto perfecto). Ignora los motores B y C del catálogo.

### 5. ¿Cómo se fabrica?
| Ficha | Se fabrica con |
|---|---|
| F01, F02, F05 | `templates/split.html` (F05: las 2 imágenes por slide son fotos de la persona; si no tiene, una foto + un bloque de color) |
| F04, F06, F07, F08 · G01 (variante papel) · G06 (variante papel) | `templates/papel.html` (F06: stickers = emojis o formas en HTML) |
| F13 | `templates/garabato.html` |
| F17, F18, F19 | `templates/datos.html` (F18 con barras, sin fondo IA) |
| G02 | `templates/noticia.html` (HTML libre: cópialo a la carpeta como `carrusel.html` y cambia imágenes y textos) |
| Todas las demás (F03, F09–F12, F14–F16, F20, G03–G15) | **HTML libre** con el estilo de su soporte (S17–S28), el visual de la ficha y las fotos de la persona. F03/G05: capturas que ella te pase. F14: su foto real. F16: personaje con emojis o formas simples. F20: collage de sus fotos recortadas con CSS. |

### 6. Render
**Plantillas propias:**
1. Escribe `spec.json` en la carpeta de la pieza (por defecto `~/Documents/CARRUSELES/<fecha>_<slug>/`). Formato en `references/plantillas.md`; ejemplos en `ejemplos/`.
2. Fotos del usuario: pregúntale la carpeta la primera vez (por ejemplo `~/Documents/MIS SELFIES`) y usa rutas absolutas o relativas al `spec.json`. Mira las fotos recortadas a 4:5 antes de elegir y de poner coordenadas: la cara nunca va debajo del texto.
3. `node ~/.claude/skills/carrusel-formatos-f100k/build.js <carpeta>/spec.json`

**HTML libre** (fichas G y estilos de la guía maestra):
1. Lee el prompt del estilo del soporte en `estilos-guia-maestra.md` y el visual de la ficha en `prompts-por-plataforma.md`. Abre el link de la referencia para ver el post.
2. Escribe `<carpeta>/carrusel.html` con el contrato de `plantillas.md`.
3. `node ~/.claude/skills/carrusel-formatos-f100k/build.js <carpeta>/carrusel.html`

Avisos: `⚠ no-cabe` / `⚠ letra-chica` → acorta el texto (no achiques la plantilla). `⚠ fuente` / `⚠ imagen` → no entregues hasta resolverlo.
Salen PNG a 2160×2700 (escala 2).

### 7. MIRA los PNG antes de entregar
Abre cada `slide-NN.png` con Read. Revisa: texto cortado, tildes y eñes, cara tapada, líneas cruzando textos, contraste, que se parezca a la referencia.
Los avisos de `build.js` no reemplazan mirar.
Entrega: rutas de los PNG + caption con el CTA de la ficha.

---


## Gotchas conocidos
- **Fuentes:** nunca `-apple-system` (en Chrome headless cae a Times). Las plantillas esperan `document.fonts.ready`. Requiere internet (Google Fonts).
- **Autofit** mide cajas, no `scrollHeight`, y borra `style.fontSize` para medir la base: el tamaño inicial de un texto con `data-fit` va en CSS (o en una variable), nunca inline en `font-size`, o cae a 16 px.
- **Chequeo de fuentes** del HTML libre usa el peso y la itálica reales: una familia cargada solo en 900 no se pregunta en 400.
- `export.js` viene dentro de esta skill. La primera vez: `cd` a la carpeta de esta skill y corre `npm install` (instala `puppeteer-core`; usa tu Google Chrome).
- F05 necesita 2 imágenes por slide: usa fotos distintas de la persona; si no alcanzan, una foto + un bloque de color.
- F18 dibuja barras: sirve para publicar, aunque la referencia usa objetos reales apilados.
- F13: el `contorno` es un óvalo suelto, no un recorte de la silueta.
