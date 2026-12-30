# G02 · Carrusel de noticia con fotos reales

Esta guía manda sobre lo que diga el catálogo de la ficha G02. La base visual es `templates/noticia.html`.

## 1 · La noticia
- Si la persona no trae una, búscala tú: algo REAL de los últimos 7 días que le importe a su clienta. Fuentes: anuncio oficial, sala de prensa, medio serio. Nunca el post de otra creadora.
- Muéstrale 3 opciones con fecha y link y espera a que elija.
- Lee la fuente entera. Cero cifras, fechas o citas que no estén ahí; lo que falte va como [VERIFICAR].

## 2 · El guion (claro y aplicado)
- **Portada = UNA frase** de 8 a 16 palabras: qué pasó + por qué le importa a su clienta. Léela como alguien que nunca oyó la noticia: si hay que adivinar qué significa, cámbiala. Nada de dos ideas pegadas ni de remates que no salen de la fuente.
- **Una idea por slide**, frases de menos de 20 palabras. Si una slide necesita releerse, pártela en dos.
- **Traduce, no reportes:** cada dato va seguido de «y a ti qué te cambia».
- **Las listas se muestran:** «10 usos», «5 cambios» → elige las 3 o 4 mejores y haz una slide por cada una, con la imagen del resultado grande y el ejemplo en su rubro. Una slide con una lista de texto no se entrega.
- Cierre: conecta la noticia con lo que vende en una frase + UNA acción.
- Entrega el guion como tabla y espera el OK.

## 3 · Las fotos reales (lo que hace que se vea de calidad)
Esta ficha NO usa las fotos de la persona como imagen principal: usa **las imágenes reales de la noticia**. Bájalas a `<carpeta>/img/` antes de diseñar. Mínimo 4, ideal 1 por slide.

| Para | Qué buscar | Dónde |
|---|---|---|
| Portada | La cara de quien protagoniza (quien la anunció, quien dirige la marca) + el logo OFICIAL, o la imagen principal del anuncio | La nota, la página oficial, Wikimedia Commons |
| Slides de «qué pasó» | Captura real de la función, del producto o del anuncio | La página oficial (captura de pantalla si no se puede bajar) |
| Slides «aplicado» | Un ejemplo real del resultado; si no hay, una foto de la persona o de su producto | La fuente, o la carpeta de fotos de la persona |

Cómo:
- **Imagen principal de una nota:** abre la página y busca `<meta property="og:image" content="…">`; descárgala con `curl -L -o img/portada.jpg "<url>"`.
- **Caras y logos:** Wikimedia Commons. Busca con
  `curl -s -A "carrusel-noticia/1.0" "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch=<nombre>&prop=imageinfo&iiprop=url&iiurlwidth=1600"`
  y baja la `thumburl`. Logos: el PNG grande del SVG oficial.
- **Capturas:** si la página no deja bajar la imagen, haz una captura de esa parte con el navegador o con Chrome sin cabeza.
- **Ábrela con Read antes de usarla:** ¿es nítida y grande?, ¿muestra de verdad lo que dice la slide?, ¿es esa persona y no alguien parecido? Si no, busca otra. Nunca estires una imagen chica.
- Anota cada una en `img/FUENTES.md` (archivo · qué muestra · link) y da el crédito en el caption con una línea «Fuente: …».

Prohibido: personas generadas con IA, logos redibujados, capturas, citas, titulares o gráficos inventados, bancos de fotos. Si de verdad no hay imagen real para una slide, resuélvela con la cifra o la frase grande en tipografía y dilo al entregar.

## 4 · Diseño (en `templates/noticia.html`)
- **Portada:** el 62 % de arriba es UNA imagen real, limpia y saturada, a sangre, sin texto encima ni velo oscuro. Línea fina con su @. Abajo, sobre negro, el titular en MAYÚSCULAS condensado y enorme, de 3 a 5 líneas que llenan el bloque, con 2 o 3 palabras clave en el acento (`<b>`). Ajusta `--t` (78 a 112 px). Al pie, «DESLIZA PARA VER MÁS».
- **Internas:** imagen arriba de al menos media slide (650 a 760 px). Fotos a sangre; capturas sobre blanco o crema, centradas y grandes. Abajo: rótulo en acento + titular (Archivo + remate en serif itálica) + 1 o 2 líneas con una frase resaltada.
- **Aplicado:** el ejemplo en el recuadro con barra de acento.
- **Cierre:** mosaico 2×2 con las imágenes del carrusel + «Comenta PALABRA» enorme + qué le mandas.
- Nada de imágenes llenas de texto en inglés como protagonista: recorta la parte visual o redibuja el dato en español con HTML.
- Si la persona pasó sus colores, cambia el acento `#F0B24A` por el suyo; el fondo oscuro se queda.

## 5 · Antes de entregar
Empieza por la portada y mírala en chico: ¿frena el dedo?, ¿la imagen se entiende en 1 segundo?, ¿el titular llena su bloque?, ¿lo entiende alguien que no conoce la noticia? Después slide por slide: imagen real de al menos media slide, cero listas de texto, cero párrafos en inglés, tildes y eñes.
