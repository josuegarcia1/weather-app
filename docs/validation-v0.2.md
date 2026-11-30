# P02 — Consolidación V0.2

Fecha: 30/11/2026. Código evaluado: 485f5143afd884454b91ba18581106df30082e52.
Preview QA dpl_8HCzyM2kkBEWN1zyjFyxUDp4eJZw READY.
Producción dpl_BtGbAituvB5wB8mDs1i47vxos6sC READY.
URL: https://weather-app-telefonia2.vercel.app.

## Cambios
Caché validada en memoria y LocalStorage con máximo 12 registros y lectura de hasta 24 horas de antigüedad; clave por id y coordenadas. Renovación a los diez minutos si visible, y al volver a primer plano si vencida. Fallos de red conservan el dato anterior identificado; no hay reintentos automáticos continuos tras fallo. La caducidad a 24 horas se comprueba al leer caché, no mediante un temporizador independiente para retirar datos ya renderizados. Prevención de duplicados y aviso de límite de favoritos. Buscador con selección de opción mediante teclado y eventos de puntero. Pronóstico horario adaptado al ancho del contenedor mediante ResizeObserver. Se mantiene ilustración SVG provisional de Santiago.

## Evidencia
- 12/12 pruebas unitarias (7 dominio/API, 5 caché); integración real opcional omitida en build normal, superada previamente en V0.1.
- Playwright/Chromium Linux con servidor local de dist y solicitudes reales a Open-Meteo: Santiago, siete días, paginación horaria, favoritos y Fahrenheit persistentes, búsqueda y selección Madrid, refresh con conexión bloqueada y recuperación, caché tras recarga, retorno a Santiago y eliminación de favorito.
- 30 combinaciones: Inicio, Pronóstico, Indicadores, Favoritos y Configuración en 320, 375, 390, 768, 1024 y 1440 px. Sin overflow horizontal de documento ni campos fuera del viewport en las comprobaciones. Cero errores JS registrados.
- npm ci, TypeScript y Vite correctos; compilación producción 1.65 s. JS gzip 70.85 kB, CSS gzip 3.63 kB. npm audit: 0 vulnerabilidades reportadas.
- HTTP 200 en raíz de producción mediante conector autenticado; nombres de bundles iguales a los de preview validado.
- Dependencias Playwright/Chromium aisladas en /tmp/p02-qa, no incorporadas al lockfile de aplicación.

## Pendientes
Pruebas de carreras de peticiones, temporizador de refresco y expiración prolongada, 429 y esquemas inválidos en navegador, caché cruzada bajo fallo y almacenamiento restringido, unidades de viento, gráficos y navegación por teclado integral. Auditoría Axe/Lighthouse, Safari iOS real y comprobación zoom. La prueba de layout no certifica ausencia de todo solapamiento interno. Capturas reales y revisión del panorama frente al prototipo. No afirmar conformidad WCAG debido al bloqueo de ampliación, ni cierre final sin aceptación.
P00 y P01 no modificados. Sin servicios de pago añadidos.
