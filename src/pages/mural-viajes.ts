import { viajes } from '../utils/registrar-viajes';
import type { Viaje } from '../modules/viaje';
import { generarInformacion } from '../components/informacion-viaje';
import { generarCollage } from '../components/collage-viaje';

const viajesRealizados: Viaje[] = viajes.filter(
    viaje =>
        viaje.estado === 'realizado' &&
        viaje.imagenes &&
        viaje.imagenes.length > 0
);


// Construye el mural completo.
export function muralViajes(): string {

    if (viajesRealizados.length === 0) {
        return `
            <div class="mural-vacio">
                <p>Todavía no hay viajes realizados.</p>
            </div>
        `;
    }

    return `
        <section class="mural-container">

            <aside class="mural-info">
                ${generarInformacion(viajesRealizados[0])}
            </aside>

            <div class="mural-galeria">

                ${viajesRealizados.map((viaje, index) =>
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

            const viaje = viajesRealizados[index];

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