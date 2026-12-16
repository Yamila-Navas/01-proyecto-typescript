# SOUVENIR

Aplicación frontend desarrollada con HTML, CSS, TypeScript y Vite. SOUVENIR permite guardar viajes y revivir recuerdos mediante un mural.

## Tecnologías

- HTML5
- CSS3 / Sass
- TypeScript
- Vite

## Modelos y datos

Los modelos están en `src/models/viaje.ts`. `Viaje` representa los datos de un viaje e incluye destino, país, fechas, estado y propiedades opcionales como presupuesto, enlaces, diario e imágenes. Los datos de ejemplo y los viajes agregados durante el uso se guardan en el array tipado `viajes`, en memoria.

## Formulario de viajes

El formulario permite ingresar destino, país, fechas de inicio y fin, y una descripción opcional. Al enviarlo, TypeScript recupera los valores con `FormData`, construye un objeto `Viaje` y lo agrega a la colección. Los datos son temporales: al recargar la página se pierden los viajes agregados durante esa sesión.

Las validaciones se organizan en `src/utils/validar-viajes.ts`. Comprueban, entre otras reglas, que destino y país tengan al menos tres caracteres, que las fechas sean válidas y que el inicio no sea posterior al fin. Si un dato no cumple las reglas, se muestra un mensaje en la página y el viaje no se registra.

## Lista e interacciones

`actualizarListaDeViajes` renderiza la colección en la página y muestra un mensaje cuando todavía no hay viajes. Los botones de estado permiten marcar visualmente un viaje planificado como realizado. Esta interacción actualiza el texto y el color del botón.

## Instalación y ejecución

Instalá las dependencias:

```bash
npm install
```

Iniciá el servidor de desarrollo:

```bash
npm run dev
```

Generá la compilación de producción:

```bash
npm run build
```
