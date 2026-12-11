# SOUVENIR

Aplicación frontend desarrollada con HTML, CSS, TypeScript y Vite. SOUVENIR es un espacio personal para guardar, planificar, organizar y revivir los recuerdos de cada viaje.

## Tecnologías
- HTML5
- CSS3
- TypeScript
- Vite

## Modelos de datos

Los modelos y tipos están organizados en `src/models/viaje.ts` y `src/models/viaje.DTO.ts`.

- **Viaje** representa la información común de un viaje: identificador, destino, país, fechas, estado y una descripción opcional. Su identificador es `readonly`.
- **ViajePlanificado** extiende `Viaje` y puede incluir enlaces de referencia y presupuesto.
- **ViajeRealizado** extiende `Viaje` y puede incluir entradas de diario e imágenes.
- **ViajeCancelado** extiende `Viaje` y puede guardar un motivo de cancelación.
- **EntradaDeDiarioViaje**, **ImagenViaje** y **LinkViaje** representan datos que se componen dentro de los viajes relacionados.
- **ViajeDTO** representa datos externos con nombres de propiedades distintos y fechas serializadas como texto. `mapearViajeDTO` valida y convierte las fechas al modelo `Viaje`.

`EstadoViaje` limita el estado a `"planificado"`, `"realizado"` o `"cancelado"`. La colección `viajesPlanificados` contiene los planificados para el futuro y `viajesRealizados` contiene los realizados. `filtrarViajesPorEstado` realiza una operación tipada sobre esas colecciones.

## Instalación
```bash
npm install
```
## Ejecución local
```bash
npm run dev
```
## Compilación
```bash
npm run build
```