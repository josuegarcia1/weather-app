# P02 — Validación final V0.4

30/11/2026. Código funcional 273619d13caece11bfb2aad71fa9343401e84278. Producción dpl_JAYB9cQnj7QJMfiUTb449k4UEYTR READY. https://weather-app-telefonia2.vercel.app.

## Mejoras
Reserva del espacio de tarjetas durante carga sin inventar valores, preconnect a APIs, precarga del SVG de Santiago y nombre accesible del selector de temperatura que incorpora la unidad visible. Se mantiene bloqueo de zoom solicitado y estética aprobada.

## Validación
La primera ejecución de preview dpl_AYVJouiCn8SEaxdEjVvivgrsVwts superó pruebas previas pero falló al crear un segundo contexto Chromium tras cerrar el primero. Se relanzó Chromium de forma independiente. Preview dpl_Cw2rjFe6jS7ZameN8VuSCyoepMHb READY: 12/12 pruebas unitarias, integración real opcional omitida en build habitual; consulta real Santiago y Madrid comprobada en navegador; 30 combinaciones de rutas/anchos; flujos de V0.3 repetidos. Axe en 10 combinaciones: solo meta-viewport. Las nuevas pruebas aisladas con fixtures QA (no publicados como información real) confirmaron LocalStorage bloqueado, respuestas de búsqueda fuera de orden y selección por teclado, cambio rápido de ciudad sin sobrescritura del pronóstico, renovación a 10 minutos con reloj controlado. Producción npm ci, tsc, Vite, 0 vulnerabilidades reportadas, 1.64 s de compilación Vite; HTTP 200 y bundles iguales a preview; artefacto QA HTTP 404. No se verificó observabilidad runtime ni Safari real.

## Lighthouse
| Métrica | V0.3 móvil | V0.4 móvil | V0.3 escritorio | V0.4 escritorio |
|---|---:|---:|---:|---:|
| Rendimiento | 74 | Sin puntuación | 100 | Sin puntuación |
| Accesibilidad | 94 | 94 | 94 | 94 |
| Buenas prácticas | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |

Lighthouse 12.8.2 sobre servidor local dist en build Vercel. V0.4 móvil FCP 2.0s, LCP 2.8s frente a 2.9s anterior. CLS y puntuación global no disponibles en repetición; causa no aislada. No se acredita mejora reproducible de rendimiento. El hallazgo label-content-name-mismatch no aparece en informes nuevos; queda limitación meta-viewport. Sin conformidad WCAG declarada.

## Cierre
Candidato funcional a V1.0, pendiente de aceptación expresa del propietario. Propuesta: mantener Safari real y rendimiento Lighthouse reproducible como mantenimiento, con restricción de ampliación accesible documentada. Capturas V0.3 conservadas y etiquetadas. P00/P01 sin cambios, P03 no iniciado.
