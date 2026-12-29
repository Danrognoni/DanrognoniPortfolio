# AGENTS.md — Portfolio de Dante Rognoni

## 1. Alcance y prioridades

Este repositorio contiene el **portfolio profesional personal de Dante Rognoni**, orientado a demostrar ingeniería full-stack, experiencia real en producción, criterio de producto y calidad de ejecución. No es una aplicación SaaS, un dashboard administrativo ni una recreación de una plantilla.

Prioridades, en este orden:

1. Fidelidad factual al CV y al perfil de GitHub de Dante.
2. Calidad visual y UX propia de un portfolio profesional de alto nivel.
3. Rendimiento, accesibilidad y experiencia mobile-first.
4. Simplicidad arquitectónica y mantenimiento futuro.
5. Animaciones con propósito, como mejora progresiva, nunca a costa de lo anterior.

Este archivo gobierna todas las decisiones del repositorio. Las skills complementan estas reglas; una sugerencia de una skill no puede contradecirlas. Las instrucciones explícitas del usuario tienen prioridad.

## 2. Stack y arquitectura no negociables

- Utilizar **Astro en su versión estable más reciente**, comprobando el dist-tag `latest` del registro npm y documentación oficial antes de instalarlo. No usar betas, RC, canary, nightly ni APIs experimentales. Registrar en el informe final la versión efectivamente instalada y mantener el lockfile.
- Sitio estático pre-renderizado en build (`output: 'static'` o su equivalente oficial vigente). El resultado debe alojarse en hosting estático sin servidor propio.
- HTML semántico, CSS moderno y **JavaScript/TypeScript nativo**. Priorizar componentes `.astro`, layout server/static rendering y CSS por encima de lógica cliente.
- **Preact es el único framework UI cliente permitido.** Instalarlo solamente cuando un componente interactivo realmente lo amerite y su beneficio supere el costo. No añadir Preact para contenido estático, navegación simple, scroll reveal, animaciones, tabs sencillos o toggles que puedan resolverse con HTML/CSS/JS nativo. Si no existe una necesidad real, no instalarlo.
- Prohibidos Angular, React, Vue, Svelte, Solid y otros frameworks UI; también SPA, SSR, server islands, endpoints server-side, bases de datos, autenticación, functions/serverless y APIs propias. No utilizar `client:only` para contenido esencial ni hidratar el árbol completo.
- No instalar librerías de animación/scroll o dependencias cliente innecesarias (incluyendo GSAP, Lenis y equivalentes). CSS nativo, Web Animations API o JavaScript/TypeScript pequeño y justificado. Las tecnologías que Dante utilizó en proyectos pueden aparecer en su portfolio, pero **no determinan el stack de este sitio**.
- Preferir cero o mínimo JS inicial. Importar scripts únicamente en la página/componente que los necesita; evitar listeners repetidos, dependencias transitivas voluminosas y renderizado dependiente de JS.
- Datos personales/proyectos en archivos de contenido estáticos, estructurados, tipados y fáciles de editar. Usar Content Collections de Astro solo si aportan utilidad y sus APIs son estables. No crear abstracciones o infraestructura sin necesidad.
- GitHub público o **Gist público** puede ser una fuente auxiliar estrictamente opcional de contenido si hay una necesidad concreta, preferentemente consultada en build con caché/fallback y sin tokens. Prohibido depender de peticiones públicas en tiempo real para renderizar el portfolio o implementar falsos backends mediante Gist. Ningún secreto, dato privado ni API key en el bundle.
- Dependencias estables, con propósito documentado; no instalar paquetes de iconos, UI, animaciones o estado masivo por comodidad. Preferir iconografía liviana y accesible e imágenes locales optimizadas.

## 3. Fuentes de contenido y veracidad

Fuentes autorizadas exclusivamente para presentar información profesional:

- El CV entregado por Dante (`CV_Dante_Rognoni_FullStack.pdf` o copia local equivalente).
- Perfil público: `https://github.com/Danrognoni` y los enlaces/referencias relevantes de su README y CV.
- Sitios públicos de los proyectos ya identificados, únicamente para verificar sus URLs y obtener recursos visuales públicos reales cuando estén disponibles. No incorporar proyectos nuevos, scraping masivo ni información extralimitada.

El CV es la base editorial. GitHub complementa únicamente detalles de los mismos proyectos y el perfil, no genera automáticamente un catálogo de repositorios. Si hay discrepancias o una afirmación no puede verificarse, conservar la versión prudente del CV u omitir el detalle, y registrarlo. No inventar clientes, números, tecnologías, URLs, repositorios, testimonios, certificaciones, premios, métricas de negocio, años de experiencia o responsabilidades.

### Perfil y experiencia a representar

- Dante Rognoni — Full-Stack Software Engineer y Técnico Universitario en Programación (UTN Mar del Plata, febrero 2024–febrero 2026, promedio 8,32/10).
- Co-Founder de ByCode Software y ByCode Studio desde marzo de 2026; equipo de dos ingenieros; desarrollo, diseño y operación de SaaS multi-tenant en producción y plataformas web a medida.
- Experiencia en arquitectura/API Gateway en Go, RLS y PostgreSQL, JWT/JWKS, idempotencia, Docker/Linux VPS, edge/Cloudflare, testing y automatización de IA local/cloud; mostrar ejemplos concretos, no una nube interminable de buzzwords.
- Ubicación profesional: Mar del Plata, Argentina (UTC-3); disponibilidad remoto/híbrido y apertura a remoto LATAM/internacional conforme a las fuentes.
- Contactos verificados: `danrognoni@outlook.es`, `https://www.linkedin.com/in/danrognoni`, `https://github.com/Danrognoni`, `https://bycode.com.ar`. El portfolio anterior es una referencia de identidad, no una plantilla a copiar ni un proyecto destacado.
- Idiomas y educación fieles al CV. No publicar información sensible adicional a la entregada/autorizada.

### Proyectos destacados (lista cerrada)

1. **DoctorChart & TurnosMédicos** — SaaS EHR y portal público de turnos: arquitectura multi-tenant, PostgreSQL RLS, seguridad de datos, Go, frontend Angular y Astro/Preact, visualización pediátrica y documentos clínicos. URLs del CV: `https://doctorchart.bycode.com.ar`, `https://turnosmedicos.bycode.com.ar` (verificar accesibilidad antes de enlazar). No mostrar datos/pacientes reales.
2. **Pointly** — SaaS de fidelización y billetera QR: ledger append-only, idempotencia atómica, outbox transaccional, billing/webhooks y UX mobile-first. URL: `https://pointly.bycode.com.ar` (verificar).
3. **Goura's Music & Fonograma Records** — e-commerce y showcase editorial/CMS: catálogo, interfaz visual y animaciones, Next.js/React, API Node/Express/Prisma/PostgreSQL y panel de administración. Verificar la URL publicada en el CV antes de incluirla.
4. **Julieta Photography** — portfolio fotográfico editorial y CMS in-situ: dirección visual, optimización de imágenes, Angular SSR, Java/Spring Boot y seguridad. Verificar repositorios o enlaces públicos pertinentes antes de incluir CTA; si no se encuentran, mostrar el proyecto sin enlace falso.

**ByCode Software & ByCode Studio** deben aparecer como experiencia/cofundación y contexto transversal de DoctorChart y Pointly, no duplicarse artificialmente como otro proyecto. **ByCode Reels & Posts** pueden mencionarse dentro de esa experiencia como pipeline editorial automatizado con Ollama, Go, Remotion, FFmpeg, Playwright y Python, no necesariamente como tarjeta adicional. **No sumar** repositorios académicos fijados, forks, ejercicios, proyectos de práctica ni otros repositorios del perfil aunque sean públicos. No usar datos de commits/stars como sustituto de casos reales.

Priorizar cuatro casos de estudio con una narrativa breve de problema → aporte/decisiones → arquitectura o diferenciación → evidencia visual/link real. No presentar claims de rendimiento no medidos (por ejemplo 60 fps) como garantías del portfolio nuevo.

## 4. Dirección de diseño y experiencia

- Diseñar una identidad visual editorial/tecnológica sofisticada, memorable y original; calidad comparable a un excelente portfolio de ingeniería y producto. No plantilla genérica de desarrollador, terminal ficticia, dashboard, bento grid repetido, tarjetas uniformes para todo, listas de chips infinitas o estética de IA cliché.
- Mostrar personalidad mediante composición, tipografía, ritmo, contraste, escala, elementos visuales útiles y recursos reales. Mantener lectura rápida para recruiters y suficiente profundidad técnica para ingenieros.
- Hero claro: nombre, rol, propuesta de valor concreta y CTA genuinos (proyectos, contacto/CV). Evitar slogans vacíos, badges decorativos, numeraciones de secciones inútiles y texto que repita lo obvio.
- Estructura preferida: navegación simple → introducción/hero → trabajo destacado → experiencia y capacidades técnicas → educación/idiomas → contacto/footer. Puede alterarse justificadamente si mejora la narrativa. Una sola página bien construida es preferible a rutas innecesarias; detalles estáticos separados solo si la profundidad lo merece.
- Usar capturas, mocks/apariencias editoriales de interfaces reales de los proyectos cuando haya recursos públicos autorizados. No fabricar pantallas que se presenten como reales ni mostrar información sensible. Si no hay un recurso usable, componer una portada tipográfica o visual abstracta explícitamente editorial, sin inventar funcionalidad.
- Mantener diseño coherente de escritorio y móvil. Contenido visible, legible y utilizable sin JavaScript. No forzar interacciones exóticas para acceder a información clave.
- Idioma base: español, conservando nombres y términos técnicos apropiados; no añadir selector ni segunda traducción salvo petición explícita. El tono debe ser conciso, profesional, humano y específico.
- CV descargable solo si el archivo está disponible y autorizado para publicarse. En caso contrario, no crear botón roto ni reconstruir un CV ficticio.
- Contacto sin backend: enlace `mailto:`, LinkedIn/GitHub y links reales, sin formulario que simule envío. No agregar analíticas, cookies, banners, trackers ni servicios externos de terceros sin autorización.

## 5. Motion y presupuesto de rendimiento

- El motion tiene que reforzar jerarquía, continuidad y feedback. Diseñar una entrada hero medida, transiciones de componentes, reveals sutiles, microinteracciones en navegación/CTA y alguna interacción visual distintiva si aporta valor real.
- Por defecto animar `transform` y `opacity`; evitar layout thrashing, filtros costosos, enormes sombras animadas y repaint continuo. No animar todas las secciones de la misma manera ni activar delays que bloqueen lectura.
- No smooth scroll artificial ni hijacking del scroll. No parallax pesado, scroll pinning obligatorio, WebGL/canvas decorativo, videos autoplay de gran tamaño, partículas, cursor personalizado intrusivo ni loops infinitos puramente ornamentales.
- Mejorar progresivamente: contenido visible si JS falta o falla. Si hay JS de reveal, usar un único IntersectionObserver compartido o una solución CSS estable con fallback; no polling ni listeners de scroll de alta frecuencia sin necesidad. No ocultar el contenido inicial si el script no llegó a ejecutarse.
- Respetar `prefers-reduced-motion: reduce`: suprimir animaciones no esenciales, desplazamientos y transiciones complejas. Interacciones deben funcionar con teclado, táctil y puntero.
- Optimizar imágenes desde Astro/assets o herramientas equivalentes estables: formatos adecuados, dimensiones explícitas, `srcset`/`sizes`, lazy loading fuera del viewport, evitar CLS y priorizar el recurso LCP sin precargar todo. Fuentes limitadas, preferentemente autoalojadas/subset, con fallback y `font-display` apropiado. No cargar recursos de red innecesarios.
- Medir en el build de producción: tamaño comprimido del JS propio inicial por ruta, dependencias y principales recursos; investigar y eliminar lo que no aporte. Objetivo: JS inicial mínimo, idealmente sin framework y cerca de 20 KB gzip de JS propio o menos para la landing; cualquier desviación requiere justificación basada en medición (no esconder bytes en scripts terceros).
- Objetivos de calidad (no promesas): LCP ≤ 2,5 s, CLS ≤ 0,1 y buena capacidad de respuesta en entorno representativo; usar Lighthouse/DevTools cuando disponible, observar Performance y documentar mediciones reales con entorno y limitaciones. No falsear métricas ni denominar INP medida de laboratorio si no existe medición de campo.

## 6. Mobile, accesibilidad y calidad web

- Mobile-first auténtico desde 320 px: composición específica, texto legible, spacing, proporciones, navegación simple, safe areas y ergonomía táctil. Verificar 320, 375, 414, 768, 1024, 1280 y 1440 px, más los casos necesarios.
- Prohibido usar `overflow-x: hidden` en `html`/`body` para tapar fallos. Encontrar el elemento causante y resolver el sizing/contención. Sin clipping de títulos, imágenes, CTAs o barras de navegación. Inputs (si existen) ≥ 16 px y controles táctiles de objetivo 44×44 px.
- Accesibilidad WCAG 2.2 AA como referencia: landmarks, heading hierarchy, enlaces con destino comprensible, contraste, foco visible, orden/tabulación lógico, alternative text útil, estados no basados solo en color y funcionamiento mediante teclado y lector de pantalla. Evitar ARIA redundante.
- Navegación y enlaces reales; anchors con comportamiento predecible. No botones falsos ni click handlers para enlaces. Probar CV/contacto/links y estados de imágenes faltantes y textos largos.
- SEO: `title`, meta description exacta, URL canónica con dominio/base cuando se sepa, Open Graph y metadata social verificables, sitemap/robots si aportan y funcionan en hosting estático, favicon propio. No metadatos falsos, keyword stuffing ni datos estructurados inventados.

## 7. Orquestación obligatoria de skills

Antes de diseñar o generar código, localizar y leer **los `SKILL.md` reales instalados** y sus referencias obligatorias. Los nombres aquí identifican roles; no inventar comandos ni asumir documentación que no existe. Usar las cinco skills compatibles, en secuencia, con una responsabilidad principal por etapa; no inventar que una se ejecutó si no existe o falla.

| Skill | Cuándo y responsabilidad | Resultado esperado |
|---|---|---|
| `ui-ux-pro-max` | Antes de implementar: investigación local de estilos, composición, colores, tipografía, UX y stack Astro. Aplicar sus Design Dials con criterio; no aceptar su salida literalmente. | Dirección artística y sistema de diseño coherente (tokens, tipografía, ritmo, motion, responsive). |
| `impeccable` | Dirección de arte y ejecución visual: leer `reference/craft-floor.md` y referencias aplicables antes de editar. Usar `shape`/`craft`/`layout`/`typeset` para construir, `animate` para motion apropiado y `critique`/`audit`/`polish`/`optimize`/`harden` para iterar, según comandos realmente disponibles. | Capturas reales, crítica accionable, correcciones y refinamiento visual y funcional. |
| `mobile-responsive` | Desde diseño y durante implementación; auditoría técnica post-build con su script real de overflow/Playwright a múltiples anchos. | Cero overflow horizontal, cero clipping y experiencia táctil correcta; evidencia visual por tamaños relevantes. |
| `ui-quality-rules` | Después de la implementación y de cada cambio importante. Aplicar reglas pertinentes al alcance, especialmente `slop-*`, `a11y-*`, `focus-*`, `interaction-*`, `mobile-*`, `nav-*`, `perf-*`, `type-*`, `layout-*`, `states-*`. Probar fixtures extremos usando las referencias. | Defectos concretos eliminados, sin AI-slop ni estados problemáticos; no inventar forms/async para usar reglas irrelevantes. |
| `web-design-guidelines` | Revisión de código y accesibilidad final; usar su flujo local auténtico y producir hallazgos `file:line`. | Corregir hallazgos aplicables, repetir revisión y registrar lo que no se pudo resolver. |

**Ignorar por completo `angular-developer` y `angular-design-excellence`**, incluso si están instaladas. No leerlas ni aplicar sus convenciones; este proyecto es Astro. No copiar reglas específicas de productos previos (Pointly/ByCode, Angular, Signal Forms) a la arquitectura del portfolio.

Las skills no compiten por rediseñar todo. `ui-ux-pro-max` define fundamentos, `impeccable` ejecuta/refina la dirección, `mobile-responsive` verifica el sistema responsive, `ui-quality-rules` detecta defectos/anti-slop, `web-design-guidelines` audita código y accesibilidad. Cualquier conflicto se resuelve a favor del alcance, fuentes, accesibilidad y rendimiento de este `AGENTS.md`.

## 8. Flujo obligatorio antes de entregar

1. Inspeccionar repositorio, fuentes, skills, herramientas y estado de Git; preservar archivos no involucrados. Si faltan fuentes o una skill esencial, informar el bloqueo sin inventar contenido.
2. Verificar versión estable Astro, restricciones de despliegue/base path y decisión de stack. Definir contenido cerrado y estructura/dirección artística antes de escribir UI.
3. Implementar sitio estático, componentes reutilizables razonables, contenido tipado, estilos, motion mínimo, enlaces y navegación; sin dependencia de backend.
4. Generar build real. Ejecutar typecheck/check si está configurado, tests relevantes si existen y comprobar que no se introduzcan errores. No añadir herramientas solo por cumplir una checklist si no aportan valor.
5. Lanzar el sitio de producción/preview; abrirlo en navegador real. Verificar escritorio y móvil, teclado y foco, reduced motion, enlaces, assets, consola, ausencia de errores y CLS, y medir JS/recursos. Usar Chrome DevTools/Playwright/MCP disponibles si existen, no simular verificaciones.
6. Ejecutar auditorías de las cinco skills según sus roles; corregir causas raíz y repetir build y capturas tras el último cambio. Comprobar que el diseño sigue siendo coherente después de las correcciones.
7. Entregar reporte corto pero verificable: versión de Astro, arquitectura, Preact sí/no y justificación, scripts/deps cliente con tamaños medidos, resultados de build, auditorías, viewports revisados, links, limitaciones, archivos principales y comando para ejecutar. No declarar «perfecto» ni afirmar tests no realizados.

## 9. Definición de terminado

El portfolio no está terminado hasta que: presenta únicamente información autorizada y los cuatro proyectos seleccionados; es visualmente distintivo y fácil de leer; desktop y móvil funcionan 320–1440+ px; todos los enlaces/CTAs existentes son legítimos; no hay backend, Angular ni dependencias cliente injustificadas; el contenido esencial funciona sin JS; reduced motion y teclado funcionan; build/check pasan o cualquier bloqueo real se informa; y las capturas/auditorías finales respaldan la entrega.
