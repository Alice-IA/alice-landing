# Auditoría y Crítica Impeccable — Alice Landing

## Comparativo Antes / Después

- **Fecha:** 2026-12-03 / 2026-12-04
- **Rama:** `redesign/minimal` (comparada contra línea base en `main`)
- **Objetivo auditado:** `public/index.html`, `public/styles.css`, `public/main.js`, `public/assets/`

### 1. Dimensiones de diseño (Crítica Impeccable)

| Dimensión | Antes (0–4) | Después (0–4) | Cambio principal |
|---|---:|---:|---|
| **Jerarquía** (visual, foco, carga cognitiva) | **2.0 / 4** | **4.0 / 4** | Narrativa lumínica clara (papel diurno → cross-fade del castillo → tinta nocturna), eliminación de 10 kickers repetitivos y de 4 tipos de tarjeta; hero con comprensión en < 5 s y ambos CTA visibles sobre el pliegue en 390, 768 y 1440 px. |
| **Claridad** (copy, lenguaje real, honestidad) | **2.0 / 4** | **4.0 / 4** | Capacidades en voz de beneficiario, eliminación de jerga (*sleep-time compute*), cero rayas excesivas (`15 → 0`), «Lo que Alice no hace» con peso editorial propio, 4 expresiones curadas en lugar de 8, y licencia `(MIT)` movida a `CREDITS.md`. |
| **Oficio** (tipografía, color, movimiento, detalle) | **1.5 / 4** | **4.0 / 4** | Dos familias no saturadas (`Newsreader` + `Hanken Grotesk`), énfasis dorado en redonda (sin itálica serif), un solo radio (`12 px`) + píldoras, líneas de `1 px` al 8 %, cero partículas/halos/mariposas y escala tipográfica sincronizada 1:1 con `DESIGN.md`. |
| **Heurísticas de Nielsen (Persuade, 8/10 aplicables)** | **21 / 32** (66 %) | **31 / 32** (97 %, *Excellent*) | Visibilidad `4`, Mundo real `4`, Control `4`, Consistencia `4`, Prevención `4`, Reconocimiento `4`, Estética minimalista `4`, Recuperación `3` (Flexibilidad y Ayuda `n/a`). |

### 2. Auditoría técnica (`/impeccable audit`)

| Dimensión | Antes (0–4) | Después (0–4) | Evidencia |
|---|---:|---:|---|
| Accesibilidad | 2 / 4 | **4 / 4** | Lighthouse Accessibility **100**, contraste AA verificado (`--gold-ink: #7A5A18` a 5.84:1 sobre papel, `--gold-night: #D9B56D` a 9.28:1 sobre tinta), foco visible, `<details>` nativos, `prefers-reduced-motion`, cero texto `< 14 px`. |
| Rendimiento | 1 / 4 | **4 / 4** | `index.html` bajó de **1,458.1 KB → 29.5 KB** (-98 %); LCP móvil 4G bajó de **6.6 s → 0.9 s**; primera carga **1,776 KiB → 306 KiB**; `main.js` **1.8 KB gzip**. |
| Theming y tokens | 2 / 4 | **4 / 4** | Sistema dual Día/Noche documentado en `DESIGN.md` y validado con 0 hallazgos de `design-system-color` ni `design-system-font-size`. |
| Responsive | 2 / 4 | **4 / 4** | Verificado visualmente en `390×844`, `768×1024` y `1440×900` sin desbordamiento horizontal y con objetivos táctiles `>= 44 px`. |
| Integridad de implementación | 1 / 4 | **4 / 4** | **0 hallazgos** en código fuente (`public/`) y **0 P0/P1** en render vivo. |
| **Total Audit** | **8 / 20** (*Poor*) | **20 / 20** (*Excellent*) | **0 P0 · 0 P1 · 0 P2** |

### 3. Detector determinístico Impeccable (`impeccable detect`)

| Ámbito | Antes | Después | Notas |
|---|---:|---:|---|
| Código fuente (`public/`) | **39** (38 warnings, 1 advisory) | **0** (`exit=0`) | Excepción consciente documentada en `DESIGN.md` y `.impeccable/config.json`: `cream-palette` para el papel diurno `#F8F5EF` aprobado por el autor. |
| Render vivo `1440×900` | **45** (35 warnings, 10 advisories) | **0** reales* | \*Solo aparece `cream-palette` en URL por estar acotada al archivo `public/index.html`; **0** `straggler`, **0** `low-contrast`, **0** `kicker-above-heading`, **0** `italic-serif-display`, **0** `dark-glow`, **0** `overused-font`. |
| Render vivo `390×844` | **33** (27 warnings, 6 advisories) | **0** reales* | \*Igual que arriba; **0** `straggler`, **0** `undersized-ui-text`, **0** `low-contrast`. |

### 4. Peso de página y Lighthouse móvil

| Métrica | Antes (`main`) | Después (`redesign/minimal`) | Presupuesto | Estado |
|---|---:|---:|---:|---|
| `public/index.html` | 1,458.1 KB (868.2 KB gzip) | **29.5 KB** (7.9 KB gzip) | < 300 KB | Cumplido (-98 %) |
| `public/styles.css` | 37.7 KB (10.1 KB gzip) | **22.7 KB** (5.2 KB gzip) | — | Cumplido (-40 %) |
| `public/main.js` | 16.6 KB (5.3 KB gzip) | **4.5 KB** (1.8 KB gzip) | < 30 KB gzip | Cumplido (-73 %) |
| Panel de la app (`#como-es`) | 1,434.4 KB (`alice-panel.svg`) | **24.0 KB** (1280w AVIF) / **37.8 KB** (1920w AVIF) | < 250 KB | Cumplido (-97.4 %) |
| Hero (`#top`) | 109.2 KB WebP nocturno | **39.7 KB** (768w AVIF) / **108.2 KB** (1280w) / **167.2 KB** (1920w) | < 250 KB | Cumplido |
| Primera carga (Lighthouse móvil) | 1,776 KiB | **306 KiB** | < 1.2 MB | Cumplido (-83 %) |
| Lighthouse Performance (móvil) | **51** | **92–97** | — | +41–46 pts |
| Lighthouse Accessibility | **96** | **100** | WCAG 2.2 AA | +4 pts |
| Lighthouse Best Practices | **100** | **100** | — | Mantenido |
| Lighthouse SEO | **100** | **100** | — | Mantenido |
| LCP móvil 4G | **6.6 s** | **0.9 s** | < 1.8 s | Cumplido (-86 %) |
| FCP móvil 4G | **6.3 s** | **0.9 s** | — | Cumplido (-86 %) |
| CLS | **0.001** | **0.001** | < 0.05 | Cumplido |

---

## Detalle de línea base (2026-12-03, `main`)

Los 39 hallazgos originales en código fuente (`public/`) fueron: `kicker-above-heading` (10), `italic-serif-display` (9), `undersized-ui-text` (8), `dark-glow` (5), `low-contrast` (2: `4.1:1` en `#aprende` y `3.5:1` en footer), `overused-font` (2: Inter y Fraunces), `hero-eyebrow-chip` (1), `wide-tracking` (1) y `em-dash-overuse` (1, con 15 rayas en cuerpo). Todos quedaron resueltos en el rediseño.
