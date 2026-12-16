import type { Viaje } from '../models/viaje.ts';
import { obtenerErrorViaje, convertirFechaDate} from '../utils/validar-viajes.ts'
import { registrarViaje, viajes} from '../utils/registrar-viajes.ts'
import {actualizarListaDeViajes} from '../components/lista-viajes.ts'

export function formularioViaje (): string {
    return `
        <div>
            <h2 class="tituloViajeFormulario">Formulario: Ingresar un Destino</h2>

            <form id="viajeFormulario" action="">
                <div>
                    <label for="destino">Destino</label>
                    <input type="text" name="destino" id="destino" required minlength="3">
                </div>

                <div>
                    <label for="pais">Pais</label>
                    <input type="text" name="pais" id="pais" required minlength="3">
                </div>

                <div>
                    <label for="fechaDeInicio">Fecha de inicio</label>
                    <input type="date" name="fechaDeInicio" id="fechaDeInicio" required>
                </div>

                <div>
                    <label for="fechaDeFin">Fecha de fin</label>
                    <input type="date" name="fechaDeFin" id="fechaDeFin" required>
                </div>

                <div>
                    <label for="descripcion">Descripcio</label>
                    <input type="text" name="descripcion" id="descripcion" maxlength="200">
                </div>

                <button type="submit">Registrar</button>

            </form>

            <p id="resultadoFormulario" role="status" aria-live="polite"></p>
        </div>
    `
}


export function inicializarFormularioViaje(): void {

    const formulario = document.querySelector<HTMLFormElement>('#viajeFormulario')
    const resultado = document.querySelector<HTMLParagraphElement>('#resultadoFormulario')

    function mostrarResultado (mensaje:string): void {
        if (resultado) {
            resultado.textContent = mensaje
        }
    }

    if (formulario) {
        formulario.addEventListener('submit', (event) => {
            event.preventDefault()
            
            const datosFormulario = new FormData(formulario)

            const destino = datosFormulario.get('destino')
            const pais = datosFormulario.get('pais')
            const fechaDeInicio = datosFormulario.get('fechaDeInicio')
            const fechaDeFin = datosFormulario.get('fechaDeFin')
            const descripcion = datosFormulario.get('descripcion')

            if (
                typeof destino !== 'string' ||
                typeof pais !== 'string' ||
                typeof fechaDeInicio !== 'string' ||
                typeof fechaDeFin !== 'string' ||
                typeof descripcion !== 'string'
            ){
                mostrarResultado("No se pudieron obtener los datos.");
                return;
            }

            const viaje:Viaje = {
                id: 50,
                estado: 'planificado',

                destino: destino,
                pais: pais,
                fechaDeInicio: convertirFechaDate(fechaDeInicio),
                fechaDeFin: convertirFechaDate(fechaDeFin),
                descripcion: descripcion
            }

            const errorValidacion = obtenerErrorViaje(viaje)
            if (errorValidacion !== null){
                mostrarResultado(errorValidacion);
                return;
            }

            console.log("Datos del viaje:", viaje);
            mostrarResultado("¡Formulario enviado correctamente!");
            formulario.reset();

            registrarViaje(viaje)

            // registree el viaje en la coleccion :) aun no le agregue un estado ni otros campos opcionales
            console.log(viajes)

            actualizarListaDeViajes(viajes)
        })
    }
}
