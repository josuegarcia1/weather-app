# Weather App

P02 — Aplicación meteorológica internacional en React, TypeScript y Open-Meteo.

[Aplicación V0.3](https://weather-app-telefonia2.vercel.app)

![Captura real del dashboard meteorológico en escritorio](docs/screenshots/dashboard-desktop.jpg)

[Captura móvil](docs/screenshots/dashboard-mobile.jpg)

## Estado
V0.3 publicada y funcionalmente validada en Chromium. 12 pruebas unitarias y 30 combinaciones pantalla/ancho superadas. Auditoría Axe y Lighthouse registrada; rendimiento móvil y verificación Safari pendientes de optimización y aceptación final.

## Desarrollo local
Node 22.x (22.12+). 
```sh
npm ci
npm run dev
npm test
npm run build
```
Prueba real opcional en PowerShell: `$env:LIVE_WEATHER='1'; npm test; Remove-Item Env:LIVE_WEATHER`.

## Documentación
- [Alcance](docs/scope-v1.md)
- [Diseño](docs/design-v1.md)
- [Arquitectura](docs/architecture-v1.md)
- [Validación inicial](docs/validation-v0.1.md)
- [Consolidación y despliegue](docs/deployment-v0.1.md)
- [Recursos visuales](docs/assets.md)
- [Validación V0.2](docs/validation-v0.2.md)
- [Auditoría de calidad V0.3](docs/quality-v0.3.md)

Datos de Open-Meteo, uso no comercial. MIT.
