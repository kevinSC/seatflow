# SeatFlow

Demo estática para elegir asientos en un concierto ficticio y reservarlos durante un minuto. La selección vive en la pestaña y se pierde al recargar. No hay pagos, servidor de reservas ni disponibilidad compartida.

## Ejecutar localmente

Entorno verificado: Node.js 22.23.4 y npm en Linux x64 con glibc. El lockfile incluye el binario de Rolldown para esa plataforma. La instalación sin red requiere los paquetes en la caché local de npm; si ya están instalados, omití el primer comando.

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
npm test
npm run build
npm run preview
```

Abrí **http://127.0.0.1:5175/**. El build genera `dist/`; la vista previa sirve esa carpeta solo en loopback. Detenela con Ctrl+C.

## Probar el recorrido

1. Elegí A1 y C1 con un toque o con Tab y Enter/Espacio. El total debe ser **ARS 32.000**. A2 está ocupado y no se puede elegir.
2. Volvé a activar C1 para quitarlo. El total baja a ARS 18.000.
3. Activá **Reservar por 1 minuto**. El mapa se bloquea y aparece el contador. En móvil, el resumen está debajo del mapa.
4. Usá **Liberar asientos** o esperá el vencimiento. El total vuelve a cero y A1 queda disponible.

`npm test` cubre selección, tarifas, bloqueo, liberación y vencimiento con tiempos controlados. La cuenta regresiva se calcula desde la hora de vencimiento, incluso si la pestaña queda en segundo plano.
