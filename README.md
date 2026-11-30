# Weather App

P02 — Aplicación meteorológica internacional en React, TypeScript y Open-Meteo.

[Aplicación V0.1](https://weather-app-telefonia2.vercel.app)

## Estado
Primera implementación publicada para revisión. 7 pruebas unitarias y 1 prueba de integración real superadas, TypeScript estricto y build Vite correctos, npm ci verificado, npm audit sin vulnerabilidades reportadas. No se considera finalizada.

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

Datos de Open-Meteo, uso no comercial. MIT.
