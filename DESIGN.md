---
name: Alice Landing
description: Sistema editorial minimalista con narrativa de luz día a noche donde la ilustración anime aporta todo el cromatismo.
colors:
  paper: "#F8F5EF"
  paper-warm: "#F1ECE2"
  ink: "#0E1626"
  ink-muted: "#424C5E"
  gold-day: "#966F24"
  gold-ink: "#7A5A18"
  blue-day: "#3A547D"
  night: "#0E1626"
  night-elevated: "#162138"
  night-text: "#F4EBDD"
  night-muted: "#B6C0D2"
  gold-night: "#D9B56D"
  gold-night-hover: "#E5C684"
  blue-night: "#6E8BB8"
typography:
  display:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "4.75rem"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.032em"
  display-mobile:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "2.5rem"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.032em"
  headline:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "3.375rem"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.028em"
  headline-mobile:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "2.25rem"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.028em"
  title:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Hanken Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.62
  ui:
    fontFamily: "Hanken Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.55
  label:
    fontFamily: "Hanken Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  surface: "12px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "72px"
  section-desktop: "136px"
components:
  button-primary:
    backgroundColor: "{colors.gold-night}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.gold-night-hover}"
    textColor: "{colors.ink}"
  button-ghost-hero:
    backgroundColor: "rgba(14, 22, 38, 0.42)"
    textColor: "{colors.night-text}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-ghost-night:
    backgroundColor: "transparent"
    textColor: "{colors.night-text}"
    rounded: "{rounded.pill}"
    padding: "10px 22px"
  pill-beta:
    backgroundColor: "rgba(14, 22, 38, 0.56)"
    textColor: "{colors.night-text}"
    rounded: "{rounded.pill}"
    padding: "4px 14px"
  plan-card:
    backgroundColor: "{colors.night-elevated}"
    textColor: "{colors.night-text}"
    rounded: "{rounded.surface}"
    padding: "36px 32px"
---

# Design System: Alice Landing

## Overview

**Creative North Star: "Editorial de luz: del papel diurno a la tinta nocturna"**

Alice se diseña con calma editorial para que la ilustración anime original lleve todo el color mientras la interfaz se mantiene en papel, tinta y un solo dorado. La página abre a plena luz del día (hero diurno y secciones en papel claro para lo práctico y cotidiano), cruza el umbral mediante un cross-fade real del mismo castillo flotante del día a la noche, y se vuelve íntima en tinta nocturna donde se habla de aprendizaje continuo, privacidad, límites y acceso.

Se rechazan explícitamente los gestos barrocos o de plantilla: partículas, estrellas, mariposas, auroras, glassmorphism decorativo, sombras de brillo con desplazamiento cero, texto con degradado, rejillas repetitivas de tarjetas con iconos en círculo, puntos que pulsan y etiquetas kicker sobre cada titular.

**Key Characteristics:**
- Narrativa lumínica continua: papel diurno → transición real del castillo (mismo encuadre) → tinta nocturna.
- El arte anime aporta todo el cromatismo; la interfaz opera en neutros cálidos/fríos y un único dorado funcional.
- Dos familias tipográficas sin monoespaciada decorativa ni itálicas serif en titulares.
- Bordes finos de 1 px al 8 % de tinta en lugar de tarjetas pesadas o sombras difusas.
- Honestidad visible: la sección «Lo que Alice no hace» recibe jerarquía editorial plena.

## Colors

La paleta separa dos atmósferas completas (día en papel y noche en tinta) verificadas a WCAG 2.2 AA sobre el render final.

### Primary
- **Dorado nocturno** (`#D9B56D`): CTA primario en todo el sitio y palabra acentuada sobre tinta nocturna (`9.28:1` sobre `#0E1626`). En hover aclara a `#E5C684`.
- **Dorado de tinta diurno** (`#7A5A18`): palabra acentuada, enlaces y numerales sobre papel claro (`5.84:1` sobre `#F8F5EF`, `5.41:1` sobre `#F1ECE2`).
- **Dorado gráfico diurno** (`#966F24`): reservado exclusivamente para bordes y detalles gráficos en superficies diurnas (nunca en texto pequeño).

### Secondary
- **Azul nocturno** (`#6E8BB8`): notas secundarias sobre tinta `#0E1626` (`5.21:1`).
- **Azul diurno** (`#3A547D`): información secundaria sobre papel (`7.4:1`).

### Neutral
- **Papel diurno** (`#F8F5EF`): lienzo principal de las secciones de día (`#como-es`, `#capacidades`, `#como-funciona`).
- **Papel cálido** (`#F1ECE2`): superficie alterna de respiro para `#personalidad`.
- **Tinta profunda** (`#0E1626`): texto principal sobre papel (`16.62:1`) y lienzo principal de las secciones de noche (`#aprende`, `#privacidad`, `#acceso`, `#preguntas`, `#invitacion`, footer).
- **Tinta secundaria** (`#424C5E`): cuerpo y pies de foto sobre papel (`7.95:1`).
- **Tinta elevada** (`#162138`): superficie diferenciada para `#limites`, tarjetas de `#acceso` y nota transparente de privacidad.
- **Marfil nocturno** (`#F4EBDD`): texto principal sobre tinta (`15.30:1`).
- **Pizarra clara** (`#B6C0D2`): texto secundario sobre tinta (`9.6:1`), teñido del mismo azul profundo en lugar de gris muerto.
- **Líneas divisoras**: `rgba(14, 22, 38, 0.08)` sobre papel y `rgba(244, 235, 221, 0.08)` sobre tinta.

### Named Rules
**The One Accent Rule.** El dorado cumple un único papel: subrayar la palabra clave de cada titular y señalar el CTA primario hacia la invitación. Nunca se usa como fondo de sección ni en halos difusos.

**The Paper Daylight Exception (Excepción de marca documentada).** El fondo papel `#F8F5EF` (y su alterna `#F1ECE2`) es una decisión consciente aprobada por el dueño del producto para contraponer el día editorial a la tinta nocturna `#0E1626`. Está registrada como excepción en `.impeccable/config.json` para `cream-palette` en `public/index.html`.

## Typography

**Display Font:** `Newsreader` (con respaldo `Georgia, Times New Roman, serif`, eje óptico `6..72`)
**Body Font:** `Hanken Grotesk` (con respaldo del sistema `-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif`)

**Character:** Serif editorial con contraste sereno y cuerpo grotesco neutro y abierto. Sin tercera familia ni fuente monoespaciada decorativa.

### Hierarchy
- **Display** (`500`, `clamp(2.5rem, 6vw, 4.75rem)`, `1.04`, tracking `-0.032em`): exclusivo del titular `h1` del hero.
- **Headline** (`500`, `clamp(2.125rem, 4.2vw, 3.375rem)`, `1.06`, tracking `-0.028em`): titulares `h2` de sección, siempre balanceados (`text-wrap: balance`).
- **Title** (`500`, `1.375rem`–`1.5rem`, `1.18`–`1.20`): encabezados `h3` de capacidades, pasos, aprendizaje y privacidad.
- **Body** (`400`, `1.0625rem` móvil / `1.125rem` escritorio, `1.62`, medida máxima `62ch`, `text-wrap: pretty`): lectura cómoda sin líneas huérfanas.
- **Label** (`500`, `0.875rem`–`0.9375rem`, `1.3`): píldora de beta, pies de figura, metadatos y enlaces de navegación. Piso absoluto de legibilidad: `>= 14px` (`0.875rem`).

### Named Rules
**The Upright Emphasis Rule.** La palabra acentuada del titular se resuelve con color dorado en `Newsreader` redonda (`font-style: normal`), sin itálica serif, para evitar el patrón genérico de IA manteniendo autoridad editorial.

**The No-Kicker Rule.** Ninguna sección lleva eyebrow o kicker en mayúsculas rastreadas sobre el titular; el `h2` carga su propia jerarquía.

## Layout

- Retícula base de `8px`, contenedor máximo `1200px`, márgenes laterales `20px` en móvil y `32px` desde `768px`.
- Ritmo vertical de sección: `136px` en escritorio (`>= 960px`) y `72px` en móvil.
- Asimetría deliberada: cabeceras en dos columnas (`1.05fr 0.95fr`), índices editoriales con columna guía fija (`5fr 7fr` en `#capacidades`, `#privacidad`, `#preguntas`) y plano ilustrado amplio a la izquierda en `#personalidad` (`1.15fr 0.85fr`).
- Breakpoints: `620px` (botones ancho completo en móvil), `680px` (2 columnas de capacidades / 4 expresiones), `768px` (márgenes tablet, 2 columnas de aprendizaje y límites), `820px` (3 pasos horizontales, 2 columnas de acceso), `900px` (nav de escritorio y splits principales), `960px` (cuerpo 18 px y ritmo 136 px).

## Elevation & Depth

El sistema es plano por defecto y comunica jerarquía por cambio de superficie tonal (`#F8F5EF` ↔ `#F1ECE2`, `#0E1626` ↔ `#162138`) y líneas de `1px` al `8%` de opacidad. No existen sombras difusas, halos dorados ni capas de glassmorphism.

### Named Rules
**The Hairline Separation Rule.** Toda división interna entre elementos editoriales usa un borde superior de `1px` al `8%` de tinta (`--border-day` o `--border-night`), nunca cajas cerradas repetitivas.

## Shapes

- **Un solo radio estructural (`12px`)** para capturas de interfaz, escenas ilustradas, retratos del avatar, nota de privacidad y tarjetas de acceso.
- **Píldora completa (`999px`)** únicamente para botones CTA y la píldora de marca «Beta privada · por invitación».

## Components

### Buttons
- **Shape:** píldora completa (`999px`), altura mínima táctil `44px` (`50px` en variante grande).
- **Primary (`btn--gold`):** relleno dorado nocturno (`#D9B56D`) con tinta profunda (`#0E1626`), padding `14px 28px`, transición de `220ms cubic-bezier(0.16, 1, 0.3, 1)` y desplazamiento sutil de `-1px` en hover.
- **Secondary / Ghost:** `btn--ghost-hero` con fondo tinta traslúcido (`rgba(14, 22, 38, 0.42)`) y borde claro sobre la ilustración del hero; `btn--ghost-night` transparente con borde `rgba(244, 235, 221, 0.22)` que cambia a dorado en hover.
- **Focus:** anillo sólido `2px` con `outline-offset: 3px` en `--gold-ink` sobre día y `--gold-night` sobre noche.

### Pills
- **Beta Pill (`pill`):** «Beta privada · por invitación» en `14px`, sin punto pulsante, sin mayúsculas rastreadas y ubicada bajo los botones del hero para acompañar sin competir con el `h1`.

### Navigation
- Barra fija de `72px` con wordmark `ALICE.` en `Newsreader` `600`, cinco enlaces (`Lo que hace`, `Cómo aprende`, `Privacidad`, `Acceso`, `Preguntas`) y CTA dorado.
- Cambia de estado según la luz de la sección activa: `is-hero` (`rgba(14, 22, 38, 0.78)`), `is-day` (`rgba(248, 245, 239, 0.96)`), `is-night` (`rgba(14, 22, 38, 0.96)`).
- En móvil (`< 900px`): botón de menú `44×44px` con `aria-expanded`, panel desplegable y cierre por tecla `Escape` con retorno de foco.

### FAQ Disclosure
- Elementos nativos `<details>` / `<summary>` con altura mínima de `60px`, borde de `1px`, foco visible por teclado e icono SVG `+` de trazo `1.75` que rota `45°` al abrir.

### Day-to-Night Castle Interlude
- Interludio panorámico (`clamp(260px, 46vw, 540px)`) que superpone `castillo-dia` y `castillo-noche` (mismo encuadre alineado al píxel) y modula la opacidad nocturna `--night-mix` con el scroll, degradándose a mezcla estática bajo `prefers-reduced-motion` o sin JS.

## Do's and Don'ts

### Do:
- **Do** conservar la narrativa lumínica día (`#F8F5EF`) → transición de castillo → noche (`#0E1626`).
- **Do** usar `--gold-ink` (`#7A5A18`) para cualquier texto dorado sobre papel claro y `--gold-night` (`#D9B56D`) sobre tinta nocturna.
- **Do** limitar el movimiento a entradas progresivas (`opacity` + `translateY(12px)`, `460ms`, escalonado `60ms`), el cross-fade por opacidad del castillo y la única deriva lenta de nubes (`52s`) en el hero, todo apagado bajo `prefers-reduced-motion`.
- **Do** mantener un máximo de 4 expresiones del avatar y servir todas las ilustraciones en AVIF + WebP responsivos con dimensiones explícitas.

### Don't:
- **Don't** agregar kickers/eyebrows sobre titulares, itálicas serif en `h1`/`h2`, texto con degradado ni fuente monoespaciada decorativa.
- **Don't** usar tarjetas con iconos en círculo, listas con palomitas (checks), glassmorphism decorativo, halos con `box-shadow` de desplazamiento cero ni puntos pulsantes.
- **Don't** regenerar a Alice, mencionar proveedores de modelos/precios/licencias en el sitio público ni eliminar los `id` de ancla existentes.
