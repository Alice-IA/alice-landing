# Alice — Landing page

Sitio estático sin dependencias ni paso de build. Se sirve directamente desde `public/` mediante Cloudflare (`wrangler.jsonc`).

## Estructura

```
.
├── public/
│   ├── index.html      # documento semántico (11 secciones, narrativa día → noche)
│   ├── styles.css      # tokens día/noche (papel y tinta), retícula de 8 px
│   ├── main.js         # Google Form, menú móvil, nav adaptativo, cross-fade día→noche y reveal
│   ├── robots.txt      # directivas para buscadores
│   ├── sitemap.xml     # mapa del sitio
│   └── assets/         # ilustraciones AVIF + WebP responsivas, panel 2x, 4 expresiones, og-image y favicon
├── wrangler.jsonc      # configuración de despliegue estático en Cloudflare
├── PRODUCT.md          # contexto de producto y reglas de contenido (Impeccable)
├── DESIGN.md           # sistema de diseño documentado y excepciones de marca
├── IMPECCABLE.md       # auditoría antes/después (detector, crítica, pesos y Lighthouse)
└── CREDITS.md          # créditos y atribuciones del proyecto
```

## Antes de publicar

1. **Formulario.** En `public/main.js` vive la constante:

   ```js
   var FORM_URL = 'https://forms.gle/yybP9qGFWTq8ATK27';
   ```

   Si queda vacía, el botón «Pide invitación» del CTA final cambia a «Formulario próximamente». Los demás CTA enlazan a `#invitacion`.

2. **Dominio.** `alice.mi-dominio.dev`, servido por Cloudflare desde `./public`.

3. **Panel de «Así se ve» (`#como-es`).** Se extrajo el SVG inline original de 1.43 MB de `public/index.html` y se rasterizó a 2x en AVIF + WebP responsivos (`alice-panel-{768,1280,1920}.{avif,webp}`, 37.8 KB en AVIF a 1920 px).

## Reglas de contenido (brief v5)

- No se mencionan proveedores de modelos, LLM, STT, TTS ni jerga de arquitectura.
- No se publican precios. La cuota futura se comunica como **50 M de tokens/mes**.
- No se mencionan licencias, open source ni self-hosting en el sitio público (los créditos viven en `CREDITS.md`).
- No se publica correo personal, GitHub ni datos personales de Jesús. Único canal: el Google Form.
- Se conservan todos los `id` y anclas del documento (`#top`, `#como-es`, `#capacidades`, `#personalidad`, `#como-funciona`, `#aprende`, `#privacidad`, `#limites`, `#acceso`, `#preguntas`, `#invitacion`).

## Paleta (Día → Noche, WCAG 2.2 AA)

| Modo | Token | Hex | Uso |
|---|---|---|---|
| Día (papel) | `--paper` | `#F8F5EF` | Fondo principal diurno |
| Día (papel) | `--paper-warm` | `#F1ECE2` | Superficie cálida alterna (`#personalidad`) |
| Día (papel) | `--ink` | `#0E1626` | Texto principal sobre papel (16.62:1) |
| Día (papel) | `--ink-muted` | `#424C5E` | Texto secundario sobre papel (7.95:1) |
| Día (papel) | `--gold-day` | `#966F24` | Bordes y acentos gráficos diurnos |
| Día (papel) | `--gold-ink` | `#7A5A18` | Texto, palabras acentuadas y numerales sobre papel (5.84:1) |
| Noche (tinta) | `--night` | `#0E1626` | Fondo principal nocturno |
| Noche (tinta) | `--night-elevated` | `#162138` | Superficie elevada (`#limites`, tarjetas de `#acceso`) |
| Noche (tinta) | `--night-text` | `#F4EBDD` | Texto principal sobre tinta (15.30:1) |
| Noche (tinta) | `--night-muted` | `#B6C0D2` | Texto secundario sobre tinta (9.6:1) |
| Noche (tinta) | `--gold-night` | `#D9B56D` | Acento editorial y CTA primario (9.28:1) |
| Noche (tinta) | `--blue-night` | `#6E8BB8` | Información secundaria sobre tinta (5.21:1) |

## Accesibilidad y rendimiento

- Contraste verificado WCAG 2.2 AA sobre el render final (incluyendo las superficies de liquid glass).
- Patrón de marca **liquid glass** (`--glass-*` en `styles.css` y `DESIGN.md`) acotado a cuatro superficies con ilustración detrás: burbujas del hero, tarjeta activa en reposo del carrusel `#capacidades`, tarjetas de `#personalidad` (`alice-atardecer`) y pasos de `#como-funciona` (`alice-ventana` al 22–24 %). Incluye fallback sólido al 92 % bajo `@supports not (backdrop-filter: blur(1px))`.
- Los archivos `public/assets/expr-*.{webp,avif}` permanecen en el repositorio sin borrarse, pero ya no se referencian en el sitio público.
- Navegación por teclado en header, menú móvil (cierre con `Escape`), carrusel nativo de capacidades (`ArrowLeft`/`ArrowRight` + foco por tarjeta, sin autoplay) y preguntas frecuentes con `<details>` nativos.
- `prefers-reduced-motion` apaga la deriva de nubes del hero, el escalado del carrusel, el cross-fade por scroll y las entradas animadas.
- Cero contenido generado por JS: el sitio es legible y funcional con JavaScript desactivado.
- Ver `DESIGN.md` e `IMPECCABLE.md` para la especificación completa y el comparativo antes/después.
