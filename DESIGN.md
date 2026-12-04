---
name: Alice Landing
description: Sistema editorial minimalista con narrativa de luz día a noche, ilustración anime como único cromatismo y patrón aprobado de liquid glass en cuatro superficies acotadas.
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
  glass-tint: "rgba(255, 251, 244, 0.60)"
  glass-tint-dark: "rgba(18, 27, 46, 0.55)"
  glass-solid-dark: "rgba(18, 27, 46, 0.88)"
  glass-edge: "rgba(255, 255, 255, 0.42)"
  glass-border-light: "rgba(255, 255, 255, 0.50)"
  glass-border-subtle: "rgba(255, 255, 255, 0.28)"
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
  subtitle:
    fontFamily: "Hanken Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.55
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
  glass: "20px"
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
  glass-chip:
    backgroundColor: "{colors.glass-tint-dark}"
    textColor: "{colors.night-text}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  glass-card-day:
    backgroundColor: "{colors.glass-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.glass}"
    padding: "28px 28px"
  glass-card-night:
    backgroundColor: "{colors.glass-tint-dark}"
    textColor: "{colors.night-text}"
    rounded: "{rounded.glass}"
    padding: "32px 28px"
  plan-card:
    backgroundColor: "{colors.night-elevated}"
    textColor: "{colors.night-text}"
    rounded: "{rounded.surface}"
    padding: "36px 32px"
---

# Design System: Alice Landing

## Overview

**Creative North Star: "Editorial de luz con vidrio líquido sobre arte ilustrado"**

Alice combina calma editorial con un sistema de luz continua: abre de día en el hero, descansa sobre papel limpio para la captura del panel (`#como-es`), despliega un carrusel de capacidades sobre el castillo diurno (`#capacidades`), cruza el atardecer en `#personalidad` (`alice-atardecer`), entra a la ventana nocturna en `#como-funciona` (`alice-ventana`) y pasa directamente a la noche editorial de aprendizaje continuo (`#aprende`, tarjetas grimorio), privacidad, límites y acceso (`#acceso` con castillos flotantes nocturnos).

El patrón **liquid glass** es una decisión explícita de marca de Jesús (no una omisión ni adorno genérico). Se aplica con una única receta tokenizada y únicamente sobre superficies que tienen ilustración real detrás, respetando límites estrictos de contraste AA sobre el render, fallback sólido al 92 % sin soporte de `backdrop-filter` y cero desenfoque durante desplazamientos o transformaciones.

**Key Characteristics:**
- Narrativa lumínica continua: hero diurno → papel (`#como-es`) → carrusel sobre castillo (`#capacidades`) → atardecer (`#personalidad`) → ventana nocturna (`#como-funciona`) → tinta nocturna (`#aprende` grimorio, `#privacidad`, `#limites`, `#acceso` sobre `castillos`, `#preguntas`, `#invitacion`).
- Barra de navegación transparente en el tope (`#top`) y al pasar sobre cualquier sección con ilustración de fondo (`data-nav-theme="transparent"`); mantiene su tinte semitransparente de papel (`is-day`) o tinta (`is-night`) sobre las secciones sólidas.
- Liquid glass como patrón de marca acotado con una sola receta (`--glass-*`) y lista cerrada de aparición.
- Dos familias tipográficas (`Newsreader` redonda sin itálica + `Hanken Grotesk`), sin monoespaciada decorativa.
- La condición de beta privada se menciona una sola vez en todo el sitio (`#acceso`).
- Honestidad visible: la sección «Lo que Alice no hace» conserva peso editorial propio.

## Colors

La paleta combina papel diurno, tinta nocturna y una única receta de vidrio tintado hacia el tono de cada escena, verificada a WCAG 2.2 AA sobre el render final.

### Primary
- **Dorado nocturno** (`#D9B56D`): CTA primario en todo el sitio, estrellas `✦` de las burbujas del hero y palabra acentuada sobre tinta (`9.28:1` sobre `#0E1626`). En hover aclara a `#E5C684`.
- **Dorado de tinta diurno** (`#7A5A18`): palabra acentuada sobre papel claro (`5.84:1` sobre `#F8F5EF`).
- **Dorado gráfico diurno** (`#966F24`): bordes y acentos gráficos en superficies diurnas.

### Secondary
- **Azul nocturno** (`#6E8BB8`): notas secundarias sobre tinta `#0E1626` (`5.21:1`).
- **Azul diurno** (`#3A547D`): información secundaria sobre papel (`7.4:1`).

### Neutral & Liquid Glass
- **Papel diurno** (`#F8F5EF`): lienzo limpio de `#como-es`.
- **Tinta profunda** (`#0E1626`): texto principal sobre papel (`16.62:1`) y lienzo nocturno.
- **Tinta elevada** (`#162138`): superficie diferenciada para `#limites`, tarjetas de `#acceso` y nota de privacidad.
- **Marfil nocturno** (`#F4EBDD`): texto principal sobre tinta (`15.30:1`).
- **Pizarra clara** (`#B6C0D2`): texto secundario sobre tinta (`9.6:1`).
- **Vidrio diurno (`--glass-tint`)** (`rgba(255, 251, 244, 0.60)`): tinte cálido con texto en tinta profunda `#0E1626` / `#162138` sobre arte iluminado (`#personalidad`). Fallback sólido: `rgba(248, 245, 239, 0.92)`.
- **Vidrio nocturno (`--glass-tint-dark`)** (`rgba(18, 27, 46, 0.55)`): tinte frío de tinta con texto `#F4EBDD` sobre arte oscuro o atenuado (`#top`, tarjeta activa de `#capacidades`, `#como-funciona`). Fallback sólido: `rgba(14, 22, 38, 0.92)`.
- **Borde especular interior (`--glass-edge`)** (`rgba(255, 255, 255, 0.42)`): reflejo superior interior de `1px`.

### Named Rules
**The Approved Liquid Glass Rule (Excepción de marca de Jesús).** El vidrio líquido es un patrón de marca consciente, nunca vidrio blanco genérico ni adorno sobre fondos planos. Solo puede aparecer en esta lista cerrada de cuatro ubicaciones con arte real detrás:
1. Hero (`#top`): las 6 burbujas individuales de canales y pilares (`radio 999px`, `--glass-tint-dark`).
2. Lo que hace (`#capacidades`): únicamente la tarjeta central activa del carrusel cuando está en reposo (`radio 20px`, `--glass-tint-dark`); las laterales usan superficie sólida y el blur se desactiva durante el scroll.
3. Personalidad única (`#personalidad`): las 3 tarjetas apiladas sobre `alice-atardecer` (`radio 20px`, `--glass-tint` cálido).
4. Cómo funciona (`#como-funciona`): las 3 tarjetas de pasos sobre `alice-ventana` al 22–24 % de opacidad (`radio 20px`, `--glass-tint-dark`).

Prohibido: vidrio sobre fondo plano sin textura, vidrio dentro de vidrio, botones de vidrio sobre tarjetas de vidrio, brillos pulsantes dentro del vidrio y `backdrop-filter` animado o sobre elementos en transformación. Siempre lleva `@supports not (backdrop-filter: blur(1px))` hacia panel sólido al 92 %.

**The Paper Daylight Exception (Excepción de marca documentada).** El fondo papel `#F8F5EF` está aprobado para las secciones diurnas y registrado en `.impeccable/config.json` para `cream-palette` en `public/index.html`.

## Typography

**Display Font:** `Newsreader` (con respaldo `Georgia, Times New Roman, serif`, eje óptico `6..72`)
**Body Font:** `Hanken Grotesk` (con respaldo del sistema `-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif`)

**Character:** Serif editorial limpia y grotesca neutra con números tabulares. Sin tercera familia ni itálicas serif en titulares.

### Hierarchy
- **Display** (`500`, `clamp(2.5rem, 6vw, 4.75rem)`, `1.04`, tracking `-0.032em`): exclusivo del `h1` del hero.
- **Headline** (`500`, `clamp(2.25rem, 4.2vw, 3.375rem)`, `1.06`, tracking `-0.028em`): titulares `h2` de sección (`text-wrap: balance`).
- **Title** (`500`, `1.5rem`, `1.18`): encabezados `h3` de tarjetas y bloques editoriales.
- **Subtitle** (`400`, `1.125rem` móvil / `1.25rem` escritorio, `1.55`, max `48ch`): subtítulo único del hero.
- **Body** (`400`, `1.125rem`, `1.62`, max `62ch`, `text-wrap: pretty`): cuerpo editorial principal.
- **UI** (`500`, `1rem`, `1.55`): botones, enlaces y descripciones dentro de tarjetas.
- **Label** (`500`, `0.875rem`, `1.3`): burbujas del hero, numerales de pasos, ejemplos y pies de figura (piso absoluto `14px`).

### Named Rules
**The Upright Emphasis Rule.** La palabra acentuada del titular se resuelve en dorado con `Newsreader` redonda (`font-style: normal`), sin itálica serif.

**The No-Kicker Rule.** Ninguna sección lleva eyebrow/kicker sobre el titular.

## Layout

- Retícula base de `8px`, contenedor máximo `1200px`, márgenes `20px` móvil y `32px` desde `768px`.
- Ritmo vertical de sección: `136px` escritorio (`>= 960px`) y `72px` móvil.
- `#top`: titular y CTA alineados a la izquierda, 6 burbujas centradas debajo (`2×3` en móvil, fila envolvente centrada máx. `560px` en escritorio).
- `#capacidades`: carrusel horizontal nativo con `scroll-snap-type: x mandatory`, tarjeta central a escala `1` / opacidad `1` y laterales a `0.88` / `0.6` (`86%` de ancho en móvil).
- `#personalidad`: composición asimétrica sobre `alice-atardecer` con titular arriba a la izquierda (dejando libre a Alice y su lazo abajo a la izquierda en escritorio, y con ventana visual dedicada sobre Alice en móvil) y 3 tarjetas apiladas a la derecha.

## Elevation & Depth

- Superficies editoriales planas con divisores `1px` al `8%` de tinta (`#como-es`, `#aprende`, `#privacidad`, `#limites`, `#acceso`, `#preguntas`).
- Superficies liquid glass con una sola elevación controlada: `inset 0 1px 0 rgba(255, 255, 255, 0.42), 0 24px 60px -24px rgba(14, 22, 38, 0.45)`. Cero halos de color con desplazamiento cero.

## Shapes

- **Radio estructural (`12px`)**: panel de la app, tarjetas de acceso y nota transparente de privacidad.
- **Radio liquid glass (`20px`)**: tarjetas de vidrio en `#capacidades`, `#personalidad` y `#como-funciona`.
- **Píldora (`999px`)**: botones CTA, flechas del carrusel y las 6 burbujas de vidrio del hero.

## Components

### Liquid Glass Surface
- **Tokens:** `--glass-tint` (día), `--glass-tint-dark` (noche), `--glass-blur: 18px`, `--glass-saturate: 1.35`, `--glass-edge`, `--glass-shadow`.
- **Fallback:** `@supports not (backdrop-filter: blur(1px))` → panel sólido al 92 % (`--glass-solid-day` / `--glass-solid-night`).
- **Performance:** máximo 3 tarjetas de vidrio visibles por viewport en secciones de tarjetas; en el carrusel solo la tarjeta activa en reposo usa `backdrop-filter`.

### Hero Glass Chips
- 6 burbujas independientes (`App`, `WhatsApp`, `Telegram`, `Discord`, `Sandbox privado 24/7`, `Memoria persistente`), cada una con estrella SVG de 4 puntas `12×12px` en `--gold-night` a la izquierda.

### Native Scroll-Snap Carousel (`#capacidades`)
- 6 tarjetas con `scroll-snap-type: x mandatory` y `scroll-snap-align: center`, sin librerías y sin autoplay.
- Flechas circulares `48×48px` (ocultas en móvil `< 768px`), 6 botones de puntos (`44×44px` de área táctil) con `aria-current`, soporte de teclado (`ArrowLeft`/`ArrowRight` + foco en cada tarjeta) y respeto total a `prefers-reduced-motion`.

### Buttons & Navigation & FAQ
- Botón primario píldora dorada (`#D9B56D` / `#0E1626`, altura mínima `44–50px`) y píldora crema de ancho completo en `#acceso` (`#F4EBDD` / `#0E1626`).
- Nav adaptativa por `data-nav-theme`: transparente (`is-hero`) en el tope y sobre toda sección con ilustración de fondo (`#top`, `#capacidades`, `#personalidad`, `#como-funciona`, `#acceso`, `#invitacion`), papel semitransparente (`is-day`) en `#como-es` y tinta semitransparente (`is-night`) en el resto; menú móvil accesible (`Escape` cierra y devuelve foco).
- Tarjetas grimorio de 4 columnas en `#aprende` (marco interior grabado, 4 runas `✦` en esquinas, medallón dorado circular de `64px` e ícono SVG).
- Preguntas frecuentes con `<details>` y `<summary>` nativos.

## Do's and Don'ts

### Do:
- **Do** usar exclusivamente la receta `--glass-*` en las 4 ubicaciones de la lista cerrada con arte detrás y fallback sólido al 92 %.
- **Do** desactivar `backdrop-filter` durante el desplazamiento del carrusel y en tarjetas laterales escaladas.
- **Do** medir contraste sobre el render compuesto (≥ 4.5:1); si falla detrás de vidrio, bajar la opacidad del arte de fondo o subir el tinte del vidrio antes de aclarar el texto.
- **Do** mencionar «beta privada» únicamente una vez en el sitio (`#acceso`).

### Don't:
- **Don't** aplicar vidrio sobre superficies planas, vidrio dentro de vidrio, botones de vidrio sobre tarjetas de vidrio ni blur animado.
- **Don't** activar autoplay en el carrusel ni volver a incluir la rejilla de avatares `expr-*` en el sitio.
- **Don't** añadir kickers sobre titulares, itálicas serif en `h1`/`h2`, precios, licencias o proveedores de modelos.
