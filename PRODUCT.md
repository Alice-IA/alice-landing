# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personas que buscan un asistente personal cotidiano con memoria continua —estudiantes, profesionales independientes y gente con semanas cargadas— que hoy pierden tiempo repitiendo contexto en chats efímeros y quieren un apoyo sereno que recuerde sus pendientes, horarios, preferencias y estilo.

## Product Purpose

Alice es una asistente personal digital con memoria que persiste entre conversaciones y mejora con cada interacción. El sitio web existe para que alguien que nunca oyó de Alice entienda qué es en cinco segundos, perciba un producto calmado y cuidado, conozca sus límites reales con honestidad y solicite invitación a la beta privada.

## Positioning

A diferencia de los chats descartables que arrancan de cero cada sesión, Alice conserva una memoria duradera y auditable en un sandbox privado 24/7, organiza y reflexiona sobre lo conversado entre sesiones, actúa en paralelo en segundo plano cuando hace falta, y mantiene la misma conversación y memoria a través de su app o del celular (WhatsApp, Telegram, Discord y Slack) sin fingir ser humana ni ocultar sus límites.

## Operating Context

- Sitio estático sin frameworks ni paso de build, servido directamente desde `public/` mediante Cloudflare (`wrangler.jsonc`).
- Único canal público de registro y contacto: el formulario de Google (`FORM_URL` en `public/main.js`; si está vacío, el botón muestra «Formulario próximamente»).
- Acceso actual en beta privada gratuita por invitación; en el futuro operará con una cuota mensual de 50 M de tokens al mes (sin precios publicados).

## Capabilities and Constraints

- **Capacidades confirmadas (en voz de beneficiario):** recuerda contexto, proyectos y preferencias entre conversaciones; se anticipa con avisos cuando importa; organiza horarios y pendientes en el calendario; revisa y redacta borradores de correo; ayuda a armar entregas en Word, PDF o Docs con el formato pedido; investiga y compara opciones en la web; divide tareas grandes en segundo plano; mantiene historial auditable de su memoria; conversa desde la app o desde WhatsApp, Telegram, Discord y Slack (texto y notas de voz por WhatsApp).
- **Límites explícitos (parte central de la propuesta):** no es humana ni finge serlo; puede equivocarse; no da consejo médico, legal ni financiero; no hace llamadas ni voz en tiempo real; solo ve lo que el usuario conecta; su memoria es buena pero no perfecta; ninguna acción sensible (enviar, borrar, comprar) ocurre sin aprobación; la memoria vive en un sandbox privado en servidor propio, mientras que el procesamiento de mensajes ocurre en servicios de terceros con sus propias políticas.
- **Restricciones editoriales no negociables:**
  - Prohibido mencionar proveedores de modelos, LLM, STT, TTS o jerga de arquitectura (*sleep-time compute*).
  - Prohibido publicar precios (solo cuota: **50 M de tokens/mes**).
  - Prohibido mencionar licencias, open source o self-hosting en el sitio público (los créditos de licencia viven en `CREDITS.md`).
  - Prohibido publicar correo personal, GitHub o datos personales de Jesús.
  - Español neutro de México: frases cortas, verbos directos, sin clichés corporativos («cabe destacar», «en el contexto de», «es importante señalar», «soluciones integrales»).
  - Conservar todos los `id` y anclas existentes (`#top`, `#capacidades`, `#personalidad`, `#como-es`, `#privacidad`, `#como-funciona`, `#limites`, `#aprende`, `#acceso`, `#preguntas`, `#invitacion`).

## Brand Commitments

- Wordmark `ALICE.` con el dorado como acento editorial y la píldora «Beta privada · por invitación».
- La ilustración anime original de Alice y su mundo de castillos flotantes es la firma visual de la marca y aporta todo el cromatismo; la interfaz no compite con el arte.
- Identidad del personaje inmutable: proviene exclusivamente de los assets provistos por Jesús; nunca se regenera ni rediseña a Alice.

## Evidence on Hand

- Captura real del panel de la app (`public/assets/alice-panel.svg`, a extraer y rasterizar a 2x para eliminar el 1.49 MB inline).
- Ilustraciones originales aprobadas: escena diurna de Alice en el castillo (`alice-castillo-dia.PNG`), plano suave sentado (`alice-castillo-dia-sentada-anime.PNG`), pareja de transición día/noche con el mismo encuadre (`Castillo_dia.PNG` + `Castillo_noche.PNG`), escena nocturna de cierre (`alice-foter.webp`), ventana nocturna (`alice-ventana.webp`) y cuatro expresiones curadas del avatar (`expr-feliz`, `expr-curiosa`, `expr-orgullosa`, `expr-dormida`).
- Ausencias que nunca deben fabricarse: testimonios de usuarios, métricas de adopción, logos de prensa, precios o integraciones no confirmadas.

## Product Principles

- **Calma por defecto:** la página se siente silenciosa y cuidada; quitar antes que añadir.
- **Una acción por pantalla:** jerarquía clara hacia la solicitud de invitación sin ruido competitivo.
- **El arte manda:** tipografía y superficies en papel y tinta neutra para que la ilustración anime lleve todo el color.
- **Honestidad visible:** decir qué no hace Alice y cómo se procesan los datos genera más confianza que prometer magia.

## Accessibility & Inclusion

- Conformidad WCAG 2.2 AA verificada sobre el render: contraste ≥ 4.5:1 en cuerpo y ≥ 3:1 en texto grande, foco visible por teclado, `<details>` nativos en preguntas frecuentes, landmarks semánticos, respeto estricto a `prefers-reduced-motion`, cero contenido dependiente de JavaScript y cero desplazamiento horizontal en 390, 768, 1440 y 1920 px.
