# Auditoría y Crítica Impeccable — Alice Landing

## Comparativo Antes / Después (incluye iteración Liquid Glass de Jesús)

- **Fecha:** 2026-12-03 / 2026-12-04
- **Rama:** `redesign/minimal` (comparada contra línea base en `main`)
- **Objetivo auditado:** `public/index.html`, `public/styles.css`, `public/main.js`, `public/assets/`

### 1. Dimensiones de diseño (Crítica Impeccable)

| Dimensión | Línea base (`main`) | Final (`redesign/minimal`) | Cambio principal |
|---|---:|---:|---|
| **Jerarquía** (visual, foco, carga cognitiva) | **2.0 / 4** | **4.0 / 4** | Hero diurno con subtítulo único y 6 burbujas de vidrio equilibradas (`4+2` escritorio, `2×3` móvil); carrusel nativo con tarjeta central destacada (`1.0`) y laterales al `0.88`/`0.6`; «beta privada» aparece una sola vez en todo el sitio (`#acceso`). |
| **Claridad** (copy, lenguaje real, honestidad) | **2.0 / 4** | **4.0 / 4** | Copy directo sin jerga (*sleep-time compute* fuera), 0 em-dashes en cuerpo, 3 tarjetas limpias en `#personalidad` sin rejilla de 8 avatares, «Lo que Alice no hace» con peso editorial y `(MIT)` movido a `CREDITS.md`. |
| **Oficio** (tipografía, color, vidrio líquido, detalle) | **1.5 / 4** | **4.0 / 4** | `Newsreader` redonda + `Hanken Grotesk`, receta única `--glass-*` aplicada solo sobre arte con textura (`#top`, tarjeta activa quieta de `#capacidades`, `#personalidad` sobre `alice-atardecer`, `#como-funciona` sobre `alice-ventana` al 22–24 %), fallback sólido al 92 % bajo `@supports not`, y tokens 1:1 con `DESIGN.md`. |
| **Heurísticas de Nielsen (Persuade, 8/10 aplicables)** | **21 / 32** (66 %) | **31 / 32** (97 %, *Excellent*) | Visibilidad `4`, Mundo real `4`, Control `4`, Consistencia `4`, Prevención `4`, Reconocimiento `4`, Estética minimalista `4`, Recuperación `3` (Flexibilidad y Ayuda `n/a`). |

### 2. Auditoría técnica (`/impeccable audit`)

| Dimensión | Línea base | Final | Evidencia |
|---|---:|---:|---|
| Accesibilidad | 2 / 4 | **4 / 4** | Lighthouse Accessibility **100**; contraste AA verificado sobre el render compuesto en todas las superficies de vidrio (`#0E1626` sobre `--glass-tint` cálido en `#personalidad`, `#F4EBDD` sobre `--glass-tint-dark` en `#top`, `#capacidades` y `#como-funciona`), nav transparente sobre imágenes y tarjetas de `#aprende`/`#acceso`; navegación por teclado en nav, carrusel (`ArrowLeft`/`ArrowRight` + foco por tarjeta, sin autoplay) y `<details>`; `prefers-reduced-motion` desactiva nubes, escalado del carrusel y entradas animadas. |
| Rendimiento | 1 / 4 | **4 / 4** | `index.html` bajó de **1,458.1 KB → 33.9 KB** (-97.7 %); LCP móvil 4G **6.6 s → 0.9 s**; primera carga **1,776 KiB → 324 KiB**; `main.js` **2.6 KB gzip**; `backdrop-filter` limitado a un máximo de 3 tarjetas por viewport y desactivado durante el desplazamiento del carrusel. |
| Theming y tokens | 2 / 4 | **4 / 4** | Tokens de papel, tinta y receta única `--glass-*` documentados en `DESIGN.md` con 0 hallazgos de `design-system-color`, `design-system-font-size` ni `design-system-radius`. |
| Responsive | 2 / 4 | **4 / 4** | Verificado visualmente en `390×844`, `768×1024` y `1440×900`: nav transparente sobre hero e imágenes, `#aprende` en grilla `4 / 2 / 1` columnas, `#acceso` con castillos flotantes nocturnos y `#personalidad` con la cara y el lazo de Alice 100 % visibles. |
| Integridad de implementación | 1 / 4 | **4 / 4** | **0 hallazgos** en código fuente (`public/`) y **0 hallazgos** en render vivo (`1440×900` y `390×844`). |
| **Total Audit** | **8 / 20** (*Poor*) | **20 / 20** (*Excellent*) | **0 P0 · 0 P1 · 0 P2** |

### 3. Detector determinístico Impeccable (`impeccable detect`)

| Ámbito | Antes (`main`) | Después (`redesign/minimal`) | Notas |
|---|---:|---:|---|
| Código fuente (`public/`) | **39** (38 warnings, 1 advisory) | **0** (`exit=0`) | Excepciones de marca documentadas en `DESIGN.md`: papel `#F8F5EF` (`cream-palette` en `.impeccable/config.json`) y receta acotada de **liquid glass** (`--glass-*`) aprobada por Jesús. |
| Render vivo `1440×900` | **45** (35 warnings, 10 advisories) | **0** (`exit=0`) | **0** errores JS, **0** contraste, **0** tipografía, **0** huérfanas. |
| Render vivo `390×844` | **33** (27 warnings, 6 advisories) | **0** (`exit=0`) | **0** `straggler`, **0** `low-contrast`, **0** `undersized-ui-text`. |

### 4. Peso de página y Lighthouse móvil

| Métrica | Antes (`main`) | Después (`redesign/minimal`) | Presupuesto | Estado |
|---|---:|---:|---:|---|
| `public/index.html` | 1,458.1 KB (868.2 KB gzip) | **33.9 KB** (8.7 KB gzip) | < 300 KB | Cumplido (-97.7 %) |
| `public/styles.css` | 37.7 KB (10.1 KB gzip) | **33.4 KB** (7.2 KB gzip) | — | Cumplido (-11 %) |
| `public/main.js` | 16.6 KB (5.3 KB gzip) | **8.0 KB** (2.6 KB gzip) | < 30 KB gzip | Cumplido (-52 %) |
| Panel (`#como-es`) | 1,434.4 KB SVG inline | **24.0 KB** (1280w AVIF) / **37.8 KB** (1920w AVIF) | < 250 KB | Cumplido (-97.4 %) |
| Hero (`#top`) | 109.2 KB WebP nocturno | **39.7 KB** (768w AVIF) / **108.2 KB** (1280w) / **167.2 KB** (1920w) | < 250 KB | Cumplido |
| Atardecer (`#personalidad`) | — (2.6 MB PNG crudo) | **39.3 KB** (768w AVIF) / **83.3 KB** (1280w) / **127.9 KB** (1920w) | < 300 KB | Cumplido |
| Ventana (`#como-funciona`) | 106.2 KB WebP | **65.1 KB** AVIF / **106.2 KB** WebP (al 22–24 % opacidad) | — | Cumplido |
| Castillos (`#acceso`) | 182.0 KB WebP | **107.7 KB** AVIF / **182.0 KB** WebP | < 250 KB | Cumplido |
| Primera carga (Lighthouse móvil) | 1,776 KiB | **324 KiB** | < 1.2 MB | Cumplido (-82 %) |
| Lighthouse Performance (móvil) | **51** | **93** | — | +42 pts |
| Lighthouse Accessibility | **96** | **100** | WCAG 2.2 AA | +4 pts |
| Lighthouse Best Practices | **100** | **100** | — | Mantenido |
| Lighthouse SEO | **100** | **100** | — | Mantenido |
| LCP móvil 4G | **6.6 s** | **0.9 s** | < 1.8 s | Cumplido (-86 %) |
| FCP móvil 4G | **6.3 s** | **0.9 s** | — | Cumplido (-86 %) |
| CLS | **0.001** | **0.001** | < 0.05 | Cumplido |

### 5. Nota sobre assets preservados sin referenciar
- Los archivos `public/assets/expr-{feliz,curiosa,orgullosa,dormida}.{webp,avif}` permanecen en el repositorio sin borrarse, pero ya no se referencian en `public/index.html` ni en ningún estilo.
