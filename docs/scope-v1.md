# P02 — Weather App | Alcance funcional V1.0

Estado: aprobado por el propietario. Fecha: 30 de noviembre de 2026.
P00 y P01 cerrados; P02 único proyecto activo. Repositorio personal verificado, rama master, MIT.

## Objetivo
Aplicación meteorológica internacional de uso no comercial para portafolio, con datos reales de Open-Meteo, interfaz en español y experiencia de producto completa. Demostrar React, TypeScript, componentes funcionales, hooks, HTTP, manejo asíncrono, validación de respuestas y pruebas.

## Módulos
| ID | Módulo | Alcance |
|---|---|---|
| M01 | Dashboard | Ciudad, condición actual, temperatura, sensación térmica, máximas y mínimas de hoy, hora del dato y actualización. |
| M02 | Buscador | Autocompletado internacional por nombre; ciudad, región y país para distinguir coincidencias; navegación por teclado y estados de búsqueda. |
| M03 | Pronóstico | Próximas 24 horas desde la hora local actual y siete días calendario incluyendo hoy, con iconos, temperaturas y probabilidad de precipitación. |
| M04 | Indicadores | Humedad, viento, presión a nivel del mar, sensación térmica, UV y precipitación; unidad y periodo de cada dato explícitos. |
| M05 | Favoritos | Guardar, consultar y eliminar ciudades, sin duplicados. Persistir selección y favoritos en navegador. |
| M06 | Gráficos | Evolución horaria de temperatura y probabilidad de precipitación; alternativa textual accesible. |
| M07 | Configuración | Celsius/Fahrenheit, preferencias de unidades de viento y actualización manual. |
| M08 | Integración API | Geocodificación, forecast, validación de datos, cancelación de solicitudes obsoletas, caché temporal y recuperación ante errores. |

## Reglas
- Ciudad inicial Santiago, Chile, sin solicitar geolocalización. Restaurar última selección válida si existe.
- Usar identificador geográfico estable y coordenadas válidas; distinguir homónimos por región/país.
- Open-Meteo Geocoding y Forecast por HTTPS. Datos derivados de modelos meteorológicos, no afirmar que son observaciones directas de estación.
- Solicitar zona horaria de la ciudad seleccionada (timezone=auto), interpretar horas y días en ella. Evitar desplazamientos por zona horaria del navegador; comprobar ciudades con zonas distintas y cambios de horario.
- Temperaturas y unidades consistentes; convertir desde una representación canónica sin alterar valores originales. No sustituir null o datos ausentes por cero. Códigos WMO conocidos con icono y descripción en español; desconocidos con estado no disponible.
- Búsqueda a partir de tres caracteres y debounce propuesto de 350 ms; cancelar peticiones anteriores con AbortController y evitar resultados fuera de orden. No consultar API por cada render.
- Caché por ciudad de 10 minutos como propuesta inicial, con sello de obtención y actualización manual controlada. Ante fallo, conservar únicamente datos reales previos de la misma ciudad, identificados como desactualizados; sin caché mostrar estado de error y reintentar. Nunca fabricar temperaturas.
- Validar esquema y alineación de series; tratar fallos HTTP, timeout, 429 y red; no realizar reintentos ilimitados.
- LocalStorage solo preferencias, favoritos y caché validada; fallos de escritura no deben bloquear consulta meteorológica. Sin claves, datos personales ni ubicación precisa.
- Atribución visible a Open-Meteo. API gratuita para uso no comercial; límite publicado de 10.000 llamadas/día y sin garantía de disponibilidad. Revisar condiciones antes de uso comercial. Presupuesto adicional previsto cero, no garantizado para escala comercial.

## UX/UI
Colores claros, jerarquía tipográfica consistente, densidad equilibrada, interfaz sin textos de prueba ni datos ficticios en producción. Sin desbordamiento horizontal o campos superpuestos. Controles móviles de al menos 16 px, prevenir zoom involuntario y documentar cualquier restricción adicional de zoom solicitada y su impacto de accesibilidad. Navegación por teclado, foco visible, contraste AA como objetivo, estados de carga/error/vacío/obsoleto. Seis prototipos originales separados y elección del propietario antes de implementar.

## Stack propuesto
React + TypeScript + Vite, CSS3, Fetch API, LocalStorage, Vitest, Playwright, GitHub y Vercel. Arquitectura por funcionalidades y hooks, sin Redux, backend, autenticación, base de datos ni servicios de pago. Versiones exactas, librería gráfica si necesaria y lockfile sujetos a etapa técnica.

## Criterios de aceptación
- AC01: mostrar Santiago y condiciones reales provenientes de API con fuente y hora.
- AC02: buscar al menos tres ciudades internacionales y distinguir coincidencias.
- AC03: consultar 24 horas y siete días coherentes con hora local, sin datos inventados.
- AC04: indicadores y unidades correctas, valores ausentes no convertidos a cero.
- AC05: favoritos y selección sobreviven a recarga, sin duplicados.
- AC06: cambio Celsius/Fahrenheit y gráficos consistentes, con alternativa textual.
- AC07: error de red, respuesta inválida y 429 tratados sin datos engañosos; caché de otra ciudad nunca se presenta como actual.
- AC08: respuesta tardía de búsqueda o forecast no sobrescribe selección más reciente.
- AC09: almacenamiento restringido/corrupto gestionado sin impedir consulta.
- AC10: responsive en 320, 375, 390, 768, 1024 y 1440 px; validar todas las vistas, teclado y Safari real cuando disponible.
- AC11: npm ci, typecheck, pruebas, build, auditoría de dependencias, documentación y despliegue verificable.
- AC12: aprobación visual y funcional del propietario antes del cierre e incorporación al catálogo P00.

## Fuera de alcance
Alertas oficiales de emergencia, radares/mapas animados, predicción propia, notificaciones push, cuentas, geolocalización automática, monetización, backend y PWA instalable.

## Referencias oficiales
- https://open-meteo.com/en/docs
- https://open-meteo.com/en/docs/geocoding-api
- https://open-meteo.com/en/pricing
- https://open-meteo.com/en/terms

Alcance aprobado. Referencia visual seleccionada por el propietario; véase docs/design-v1.md. Programación pendiente de arquitectura.
