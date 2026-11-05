# Alice — Landing page

Sitio estático, sin dependencias ni build. Se sirve tal cual (el brief pide que salga por el túnel de Cloudflare).

## Estructura

```
site/
├── index.html      # toda la página, semántica, sin frameworks
├── styles.css      # tokens de la paleta + componentes
├── main.js         # nav, menú móvil, estado del hero, reveal on scroll
├── assets/         # recortes de la hoja de diseño del avatar
└── README.md
```

## Antes de publicar

1. **Formulario.** En `main.js` hay una constante:

   ```js
   var FORM_URL = ''; // <-- pegar aquí la URL del Google Form
   ```

   Mientras esté vacía, el botón «Pide invitación» del CTA final muestra
   «Formulario próximamente». Los demás botones son anclas a `#invitacion`.

2. **Dominio.** `alice.mi-dominio.dev`, en el túnel de Cloudflare.

3. **Panel de la sección «Así se ve».** `#como-es` ya no es un mockup de chat
   en DOM: es el SVG del diseño (`assets/alice-panel.svg`, inline en
   `index.html` con `class="app-svg"`). Sus 16 ids llevan prefijo
   `alice-panel-` para poder repetirlo sin colisiones. El tamaño lo pone
   `.app-svg` en `styles.css`; el SVG no depende de la hoja de estilos.
   Pesa 1.43 MB porque conserva tres PNG en base64 (uno de 594 KB que solo
   se ve al 13 % en la tarjeta de música): si algún día hay que adelgazar la
   página, ese es el primer sitio donde mirar.

## Reglas de contenido (del brief v5)

- No se mencionan proveedores de modelos, LLM, STT ni TTS.
- No se publican precios. La cuota se comunica como **50 M de tokens/mes**.
- No se mencionan licencias, open source ni self-hosting.
- No se publica correo, GitHub ni datos personales de Jesús. Único canal: el Google Form.

## Paleta

| Token | Hex | Uso |
|---|---|---|
| `--bg` | `#111A2E` | Fondo |
| `--panel` | `#1B2740` | Paneles, tarjetas |
| `--btn` | `#263B62` | Botones y burbujas |
| `--accent` | `#6E8BB8` | Eyebrows, iconos, enlaces |
| `--text` | `#F4EBDD` | Texto principal |
| `--gold` | `#D9B56D` | Acento editorial (`<em>`), estados |
| `--hair` | `#E8CBA0` | Detalles del personaje |
| `--mood` | `#E8B9AC` | Indicador de conversación |

El estado «hablando» usa verde (`#A8D8B0`) porque la hoja de diseño define
reposo azul / pensando ámbar / hablando verde.

## Accesibilidad

- Contraste verificado AA: texto principal 9.4:1, secundario 7.3:1,
  atenuado 5.7:1, eyebrow 5.0:1.
- `prefers-reduced-motion` desactiva animaciones y el ciclo de estados.
- Foco visible en botones y enlaces.
- `alt` descriptivo en el hero y en cada expresión. El `banner.jpg` del CTA
  final va con `alt=""` + `aria-hidden="true"` porque es decorativo.
- Sin overflow horizontal a 390, 768 y 1440 px (verificado: `scrollWidth`
  siempre igual al viewport).
- Sin JS el contenido se ve igual: el reveal on scroll solo se aplica si
  `IntersectionObserver` existe, y hay un timeout de seguridad a los 3 s que
  fuerza `opacity:1` si algo no disparó.

## Assets

Todo se deriva de `Alice References/` (el tar que compartió Jesús):

- `alice-hero.webp` — la escena nocturna del hero, **1402×1122**, sacada de
  `alice_hero.PNG`. **109 KB.** Es la que se sirve por defecto.
- `alice-hero.jpg` — el mismo archivo en JPEG (145 KB). Respaldo para
  navegadores sin WebP. El `<source>` de WebP tiene prioridad.
- `alice-hero-source.jpeg` — el hero anterior (1280×1024), guardado por si
  hay que volver atrás.
- `expr-*.webp` — ocho expresiones de **320×320** recortadas de
  `alice_expresions.PNG`. **~18 KB cada una** (antes eran PNG de 60–72 KB).
  La hoja trae once; faltan `molesta`, `pensativa` y `escribiendo`, ya
  recortadas y disponibles si algún día se amplía la rejilla.
- `favicon.png` — 64×64 derivado de la cara de Feliz. Antes el favicon era el
  PNG de 200×224 completo, que no es un icono.
- `alice-ventana.webp` — la ventana de Alice (1400 px), fondo atenuado de
  "Cómo funciona". Se sirve como `<img loading="lazy">` decorativo, no como
  `background-image` de CSS, para que no bloquee la carga inicial.
- `castillos.webp` / `castillos.jpg` — la escena de los castillos flotantes,
  fondo de la sección **Acceso**. Ojo: el PNG original traía **barras negras
  horneadas** (126 px arriba = 17,4 %, y 114 px abajo = 15,7 %) que se veían
  como bandas dentro de la sección. El archivo servido está recortado a
  `2170×485`; el útil tiene proporción 4,47:1.
- `alice-foter.webp` / `alice-foter.jpg` — la escena de cierre (1900 px),
  fondo del CTA **Beta privada**.

### Cómo se recortaron las expresiones

La hoja `alice_expresions.PNG` (1312×1199) trae **dos piezas por celda**: la
figura de cuerpo entero arriba y el busto de la cara abajo, con la etiqueta
debajo. Lo que va en "Personalidad única" es el busto, no el cuerpo.

El recorte no se hizo a ojo: se separaron las 22 manchas de la hoja por umbral
de color contra el fondo `#182233` — 11 cuerpos + 11 bustos, emparejados por
posición — y se leyó cada etiqueta con OCR para nombrarlas. Cada cara se pega
sobre un lienzo cuadrado del color exacto del fondo (mediana de un anillo a
3 px del borde), así el recorte no arrastra pelo del vecino ni texto de la
etiqueta. Verificado: 0 % de píxeles de etiqueta en el borde inferior, 0 % de
pelo ajeno en el borde derecho, y el contenido del tercio inferior ocupa
71–76 % del ancho en las ocho (si fuera un cuerpo, las piernas darían un
ancho mucho menor y variable).

## Capa de vida

Todo lo decorativo se genera desde `main.js` dentro de contenedores
`aria-hidden`; no hay una sola línea de contenido creada por JS.

| Capa | Dónde | Cómo |
|---|---|---|
| Estrellas | hero + footer | tres profundidades; el titileo es CSS puro (`--o`, `--tw`, `--td`) |
| Aurora | hero | un degradado radial que se mece con `translate3d` |
| Motas doradas | hero + footer | suben y se apagan (`--dur`, `--dx`, `--peak`) |
| Destello | hero | cada 6–10 s, nunca constante |
| Mariposa | hero + footer | una sola, lenta |
| Parallax | hero | 2–4 px, solo con puntero fino, con inercia |
| Apagado por scroll | hero | `--fade` baja la opacidad del cielo al alejarse |
| Pausa | ambos | `hero-away` / `foot-away` / `page-hidden` pausan animaciones fuera de vista |

Reglas que se respetan: solo `transform` y `opacity`; `prefers-reduced-motion`
apaga todo sin recargar (se destruye y se reconstruye en vivo); en móvil hay
menos partículas (42 en total frente a 98 en escritorio) y no hay parallax.

Medido en Chrome sin GPU: ~17 ms por frame con todo encendido, igual que la
versión anterior sin la capa nueva. La aurora **no** lleva `filter: blur()` ni
anima `scale`: eso obligaba a re-rasterizar la capa en cada frame y hundía el
hero a ~20 fps.

## Tarjetas de "Aprendizaje continuo"

Se rediseñaron como tarjetas de grimorio, acotadas a `#aprende` para no tocar
las de Capacidades ni el resto del sitio:

- fondo con degradado `--panel` → `--bg` más un resplandor dorado arriba;
- marco interior de 1 px grabado a 7 px del borde;
- cuatro ✦ de la marca en las esquinas, dibujados con `background-image` en
  **cuatro capas** — con una sola capa el navegador descarta las otras tres
  posiciones y el glifo aparece únicamente arriba a la izquierda;
- el icono pasa a medallón circular de 64 px con halo dorado;
- título en Fraunces (la serif que ya usa el sitio en los `<em>`), texto centrado;
- la nota al pie pierde la raya y gana un ✦ de separación.

Contraste medido sobre el render: **6.9:1** en escritorio, **7.1:1** en tablet,
**6.9:1** en móvil (AA pide 4.5:1). Sin overflow en 1440, 768 y 390.

## Reparto del CTA final

La última sección pasó de estar centrada a un reparto en dos tiempos, como la
referencia: bloque de texto arriba a la izquierda (eyebrow, titular, subtítulo),
y abajo una fila con la nota legal a la izquierda y el botón a la derecha.
En móvil la fila se apila y el botón ocupa el ancho completo.

Sobre la imagen: velo diagonal al 94 %→72 % desde la izquierda (donde vive el
texto) que se abre al 74 % del ancho, más dos desvanecidos verticales para que
la sección no empiece ni acabe en un corte duro. Contraste medido sobre el
render: titular 14.5:1, subtítulo 7.2:1, nota 5.4:1.

El fondo de "Cómo funciona" usa la captura de la ventana al 34 % con máscara
radial y desvanecido vertical. Contraste del texto de los pasos sobre la
tarjeta: 6.8:1.

## Fondos de sección

| Sección | Imagen | Opacidad | Velo |
|---|---|---|---|
| Cómo funciona | `alice-ventana.webp` | 34 % (26 % en móvil) | máscara radial + desvanecido vertical |
| Acceso | `castillos.webp` | 58 % (42 % en móvil) | diagonal 90 %→66 % desde la izquierda + roce vertical 7 % |
| Beta privada | `alice-foter.webp` | 55 % | diagonal 94 %→72 % desde la izquierda + verticales |

Las tres van como `<img loading="lazy">` decorativo con `aria-hidden`, no como
`background-image`, para que no compitan con la primera pantalla.

Contraste medido sobre el render final:

- Acceso: titular **7.5:1**, precio **12.0:1**, items de la lista **6.4:1**
- Beta privada: titular **13.3:1**, subtítulo **7.1:1**, nota **5.9:1**
