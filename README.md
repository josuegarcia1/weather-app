# Weather App

P02 — Aplicación meteorológica internacional en React, TypeScript y Open-Meteo.

[Aplicación V0.2](https://weather-app-telefonia2.vercel.app)

## Estado
Revisión V0.2 publicada: 12 pruebas unitarias superadas, flujos Chromium con API real y 30 combinaciones pantalla/ancho verificadas. TypeScript, npm ci y build correctos, npm audit sin vulnerabilidades reportadas. Pendientes: auditoría integral, Safari real, fidelidad visual y aceptación de cierre.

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

Datos de Open-Meteo, uso no comercial. MIT.
