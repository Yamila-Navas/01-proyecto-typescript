import type { Viaje, EstadoViaje } from '../models/viaje.ts'
import { viajes } from '../utils/registrar-viajes.ts'

export function actualizarEstadoDeViajes(): void {
    const listaDeViajes = document.querySelector<HTMLDivElement>('#seccionListaDeViajes')

    if (!listaDeViajes) {
        return
    }

    listaDeViajes.addEventListener('click', (event) => {
        const elemento = event.target

        if (elemento instanceof HTMLButtonElement && elemento.classList.contains('btn-estado')) {
            const id = Number(elemento.dataset.id)
            const nuevoEstado: EstadoViaje = 'realizado'

            if (elemento.textContent === 'planificado') {
                elemento.textContent = nuevoEstado
                elemento.style.backgroundColor = 'rgba(30, 130, 30, 0.713)'

                // esto por ahora no estoy haciendo nada con estos viajes actualizados
                const viajesActualizados = viajes.map((viaje) => {
                    if (viaje.id === id) {
                        return {
                            ...viaje,
                            estado: nuevoEstado
                        }
                    }
                })
                void viajesActualizados
            }
        }
    })
}

export function actualizarListaDeViajes(viajes: Viaje[]): void {
    const listaDeViajes = document.querySelector<HTMLDivElement>('#seccionListaDeViajes')

    if (!listaDeViajes) {
        return
    }

    const titulo = document.createElement('h2')
    const mensaje = document.createElement('p')
    const lista = document.createElement('ul')

    titulo.textContent = 'Lista: Viajes Registrados'
    mensaje.id = 'mensaje'
    lista.id = 'listaViajes'
    lista.className = 'listaViajes'

    if (viajes.length === 0) {
        mensaje.textContent = 'Aún no tenemos viajes registrados.'
    } else {
        const elementos = viajes.map((viaje) => {
            const item = document.createElement('li')
            const informacion = document.createElement('div')
            const lugar = document.createElement('p')
            const descripcion = document.createElement('p')
            const boton = document.createElement('button')

            lugar.textContent = `${viaje.destino}, ${viaje.pais}`
            lugar.className = 'tituloLugar'
            descripcion.textContent = viaje.descripcion ?? 'No descripto'

            boton.type = 'button'
            boton.textContent = viaje.estado
            boton.className = 'btn-estado'
            boton.dataset.id = String(viaje.id)
            boton.style.backgroundColor = '#a5895b'

            informacion.append(lugar, descripcion)
            item.append(informacion, boton)
            return item
        })

        lista.append(...elementos)
    }

    listaDeViajes.replaceChildren(titulo, mensaje, lista)
}
