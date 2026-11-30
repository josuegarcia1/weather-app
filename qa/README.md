# QA

En Linux compatible, ejecutar `npm ci` y `sh qa/run-preview.sh`. Las dependencias de QA se instalan en /tmp/p02-qa y no forman parte del build público. El script realiza consultas reales a Open-Meteo y simula fallos únicamente en el navegador aislado. Los informes se guardan en dist/qa-evidence; no publicar ese directorio en producción. Lighthouse es laboratorio, no sustituye medición de campo o Safari real.
