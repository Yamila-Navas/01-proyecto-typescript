import type { ViajeRealizado } from '../models/viaje.ts';


// Construye la información de un viaje.
export function generarInformacion(viaje: ViajeRealizado): string {
    return `
        <article class="informacion-contenido">

            <h1>${viaje.destino}, ${viaje.pais}</h1>

            <p class="descripcion">${viaje.descripcion}</p>

            <p class="fechas">
                ${viaje.fechaDeInicio.toLocaleDateString()}
                -
                ${viaje.fechaDeFin.toLocaleDateString()}
            </p>

            <div class="diario">
                <h2>Diario de viaje</h2>

                ${(viaje.diario ?? []).map(entry => `
                    <div class="diario-entry">
                        <p>
                            <strong>${entry.fecha.toLocaleDateString()}</strong>
                            ${entry.contenido}
                        </p>
                    </div>
                `).join('')}

            </div>

        </article>
    `;
}
