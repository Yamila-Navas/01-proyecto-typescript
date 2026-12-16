import { viajes } from '../utils/registrar-viajes';
import {filtrarViajesMural} from '../utils/obtenerViajes.ts'
import type { Viaje } from '../models/viaje.ts';
import { generarInformacion } from '../components/informacion-viaje';
import { generarCollage } from '../components/collage-viaje';

/// voy a traer los que puedo mostrar en el mural
const viajesMural: Viaje[] = filtrarViajesMural(viajes)


// Construye el mural completo.
export function muralViajes(): string {

    if (viajesMural.length === 0) {
        return `
            <div class="mural-vacio">
                <p>Todavía no hay viajes realizados.</p>
            </div>
        `;
    }

    return `
        <section class="mural-container">

            <aside class="mural-info">
                ${generarInformacion(viajesMural[0])}
            </aside>

            <div class="mural-galeria">

                ${viajesMural.map((viaje, index) =>
                    generarCollage(viaje, index)
                ).join('')}

            </div>

        </section>
    `;
}


// Detecta cuándo comienza un nuevo viaje.
export function inicializarMuralViajes(): void {

    const informacion = document.querySelector<HTMLElement>('.mural-info');

    const secciones = document.querySelectorAll<HTMLElement>('.mural-viaje');

    if (!informacion || secciones.length === 0) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const index = Number(
                (entry.target as HTMLElement).dataset.viajeIndex
            );

            const viaje = viajesMural[index];

            if (!viaje) return;

            informacion.innerHTML = generarInformacion(viaje);

        });

    }, {
        root: null,
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0
    });

    secciones.forEach(seccion => observer.observe(seccion));
}