import { viajesRealizados } from '../utils/registrar-viajes';
import { validarViajeRealizado } from '../utils/validar-viajes';
import type { ViajeRealizado } from '../models/viaje.ts';
import { generarInformacion } from '../components/informacion-viaje';
import { generarCollage } from '../components/collage-viaje';



/// voy a filtrar solo los que tienen imagenes para mostrar en el muro, tambien lo valido
const viajesRealizadosFiltrados: ViajeRealizado[] = viajesRealizados.filter(
    viaje => viaje.imagenes !== undefined && viaje.imagenes.length > 0 && validarViajeRealizado(viaje)
);


// Construye el mural completo.
export function muralViajes(): string {

    if (viajesRealizadosFiltrados.length === 0) {
        return `
            <div class="mural-vacio">
                <p>Todavía no hay viajes realizados.</p>
            </div>
        `;
    }

    return `
        <section class="mural-container">

            <aside class="mural-info">
                ${generarInformacion(viajesRealizadosFiltrados[0])}
            </aside>

            <div class="mural-galeria">

                ${viajesRealizadosFiltrados.map((viaje, index) =>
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

            const viaje = viajesRealizadosFiltrados[index];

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
