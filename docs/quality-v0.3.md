# P02 — Auditoría de calidad V0.3

Fecha 30/11/2026. Código desplegado 51a5e9f9b1c337e03f665f2cc3af28259461d0f7. Producción dpl_GsN9s8UzvmPPA8V8fTvE3YaHpZv4 READY. URL https://weather-app-telefonia2.vercel.app. V0.3 es etiqueta de revisión funcional, package.json conserva 0.1.0.

El propietario expresó conformidad con V0.2. Se mantuvo la interfaz, incluyendo el panorama SVG original (no fotografía real).

## Evidencia
- Preview inicial dpl_9gJEBuK4bQ8uFNP5x7eX1yQ4bmNC y repetición dpl_CU5FZYKnjN3yWjysKWJfkEx9rumr READY.
- 12/12 pruebas unitarias, integración real opcional omitida en compilación normal. Playwright Chromium repitió consulta real Santiago, búsqueda Madrid, favoritos, Fahrenheit, recarga, caché, pérdida y recuperación de conexión; añadió viento m/s, gráfico de lluvia y sus 24 valores, enlace de salto al contenido, HTTP 429, respuesta JSON inválida, fallo sin caché de ciudad nueva y expiración de datos ya visibles después de 24 horas mediante reloj controlado. Fallos de red inyectados solo en QA.
- 30 combinaciones de 5 vistas y 6 resoluciones (320,375,390,768,1024,1440), sin desbordamiento del documento ni campos fuera del viewport; 0 errores JS en los flujos comprobados.
- Axe: primera ejecución halló contraste 4.39:1 del subtítulo de marca en escritorio y meta-viewport. Se oscureció el texto; repetición en las 5 vistas y 375/1440 px reportó únicamente meta-viewport (10 auditorías). Bloqueo de ampliación conservado por requisito del propietario; no se declara conformidad WCAG.
- Lighthouse 12.8.2 laboratorio Chromium, servidor local dist dentro de build Vercel, perfiles oficiales móvil y escritorio. No es auditoría de campo/CDN. Móvil: rendimiento 74, accesibilidad 94, buenas prácticas 100, SEO 100; escritorio: 100,94,100,100. Móvil FCP 2.0s, LCP 2.9s, CLS 0.39. Prioridad: estabilidad visual durante carga y preconexión API. También se detectó label-content-name-mismatch en ambos perfiles (comprobación manual pendiente). No atribuir toda la penalización al zoom. No se han repetido métricas Lighthouse para comprobar reproducibilidad.
- npm ci, TypeScript y build de producción 1.42 s; JS gzip 70.97 kB, CSS gzip 3.62 kB, 0 vulnerabilidades npm reportadas. Raíz HTTP 200 y bundles iguales a preview, QA-evidence/axe.json HTTP 404 en producción. Verificación por integración autenticada.
- Capturas reales de Chromium Linux con datos API y preferencias Fahrenheit/m/s de las pruebas: escritorio 1440×900, 135460 bytes, SHA256 informado 24d8c8925d829ec9cc438d39ce49fbac55aec90086a63fa170cf152df5e306ff; móvil 375×900, 49279 bytes, SHA256 informado 56e5007a5e834a29483891f2e26fb849e805e640e9e0a9942af74f29687910b0. Imágenes ilustrativas SVG existentes, tipografía disponible en el entorno Linux puede diferir de referencia. No son imágenes generadas de interfaz.

## Pendientes antes del cierre
Reducir CLS móvil, revisar nombre accesible de controles, repetir Lighthouse; Safari iOS real y bloqueo zoom; prueba específica de peticiones en carrera, refresco periódico y storage bloqueado en navegador (cubierto parcialmente en unidad). Revisión de accesibilidad manual. Aceptación expresa de cierre. P00/P01 intactos, no incorporar P02 al catálogo aún.
