import type { ViajeRealizado } from '../models/viaje.ts';


// Construye el collage de fotografías de un viaje.
export function generarCollage(viaje: ViajeRealizado, index: number): string {
    return `
        <section 
            class="mural-viaje"
            data-viaje-index="${index}"
        >

            <div class="mural-collage">

                ${(viaje.imagenes ?? []).map(image => `
                    <figure class="imagen-entry">

                        ${image.fecha ? `
                            <figcaption>
                                ${image.fecha.toLocaleDateString()}
                            </figcaption>
                        ` : ''}

                        <img
                            src="${image.url}"
                            alt="Fotografía de ${viaje.destino}, ${viaje.pais}"
                            loading="lazy"
                        >

                    </figure>
                `).join('')}

            </div>

        </section>
    `;
}
