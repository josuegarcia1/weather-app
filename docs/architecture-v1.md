# P02 — Arquitectura técnica V1.0
Estado: propuesta para aprobación. Sin implementación ni instalación de paquetes.

## Stack y estructura
React funcional + TypeScript estricto, Vite, CSS3, Fetch API, LocalStorage, Vitest y Playwright. Node 22.x compatible con versiones exactas a verificar; lockfile real y npm ci. Sin Redux, backend, autenticación ni base de datos. Gráficos SVG declarativos en React, sin dependencia adicional si satisfacen alcance.
src/features/{dashboard,search,forecast,indicators,favorites,charts,settings}; src/core/{api,storage}; src/shared/{components,hooks,types,styles,utils}; App.tsx y main.tsx. Pruebas unitarias e integración en tests; documentación en docs.

## Contratos
City: id estable, name, admin1?, country, countryCode?, latitude, longitude, timezone?; coordenadas válidas. WeatherSnapshot: cityId, timezone, fetchedAt, current, hourly[], daily[], unidades canónicas y origen. Current/Hourly/Daily: campos tipados, datos ausentes null, código WMO interpretado de forma segura. Preferences: temperatureUnit C/F, windUnit km/h o m/s. Favoritos y selección persistidos con versión de esquema. Validar respuestas JSON como unknown antes de transformar; verificar series alineadas y rangos.

## Servicios y flujo
Geocoding API por nombre >=3 caracteres, debounce 350ms. Forecast API por latitud/longitud, timezone=auto, series necesarias para 24 horas y siete días. Solicitar días suficientes para cubrir 24 horas incluso al finalizar el día. Contratos exactos de parámetros a verificar contra documentación oficial antes de programar. Mantener unidades canónicas; conversiones puras en presentación. Manejo de fecha/hora en zona de la ciudad, nunca asumir que el navegador está en ella; usar timestamps inequívocos para series y etiquetas locales, contemplar DST.
Hooks useCitySearch, useWeather, useFavorites, usePreferences. Cancelar solicitudes obsoletas y comprobar identidad/secuencia al resolver. Cache por ciudad 10 minutos; conservar solo datos válidos de la misma ciudad ante error y etiquetar antigüedad. Timeout, HTTP 429 y fallos de red controlados, sin bucles automáticos. Actualización manual con protección de solicitudes duplicadas. Fallo de LocalStorage no bloquea consulta; tratar corrupción sin ocultar error relevante.
App coordina ciudad seleccionada y vista; componentes reciben props tipadas, selectores puros construyen resúmenes, gráficos y unidades. Sin renderizar datos de otra ciudad durante transición. No geolocalización ni claves.

## Implementación propuesta
F01 shell, estilos y navegación; F02 contratos, API, validación y caché; F03 búsqueda y favoritos; F04 dashboard, pronóstico e indicadores; F05 gráficos y preferencias; F06 pruebas de dominio, integración API y navegador; F07 despliegue y documentación. Pruebas con fixtures explícitos solo en QA; comprobaciones reales de API separadas, sin fingir éxito de red. Atribución y condiciones no comerciales de Open-Meteo. No publicar P02 como cerrado antes de AC01–AC12 y aceptación.
