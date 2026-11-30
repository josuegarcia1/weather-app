# Weather App

P02 — Aplicación meteorológica internacional en React, TypeScript y Open-Meteo.

[Aplicación V1.0](https://weather-app-telefonia2.vercel.app)

![Captura real del dashboard meteorológico en escritorio](docs/screenshots/dashboard-desktop.jpg)

[Captura móvil](docs/screenshots/dashboard-mobile.jpg)

## Estado
V1.0 cerrada funcionalmente por aceptación expresa del propietario el 30/11/2026. Corresponde a la compilación V0.4 publicada, sin cambios funcionales. 12 pruebas unitarias, 30 combinaciones pantalla/ancho, concurrencia, almacenamiento bloqueado y renovación periódica comprobados. Pendientes de mantenimiento aceptados: Safari real, rendimiento Lighthouse reproducible y limitación de ampliación accesible por bloqueo de zoom. Capturas reales de V0.3, con identidad visual conservada.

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
- [Validación final V0.4](docs/quality-v0.4.md)
- [Acta de cierre V1.0](docs/closure-v1.md)

Datos de Open-Meteo, uso no comercial. MIT.
