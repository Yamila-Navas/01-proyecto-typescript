import type { ViajeDTO } from '../models/viaje.DTO.ts'
import type { Viaje } from '../models/viaje.ts'

//// mapeo de viaje DTO
export function mapearViajeDTO (datos: ViajeDTO): Viaje {
    const fechaDeInicio = new Date(datos.service_fechaDeInicio)
    const fechaDeFin = new Date(datos.service_fechaDeFin)

    if (Number.isNaN(fechaDeInicio.getTime())) {
    throw new Error("La fecha de inicio del viaje no es válida");
    }

    if (Number.isNaN(fechaDeFin.getTime())) {
    throw new Error("La fecha de fin del viaje no es válida");
    }

    return {
        id: datos.service_id,
        destino: datos.service_destino,
        pais: datos.service_pais,
        fechaDeInicio,
        fechaDeFin,
        estado: datos.service_estado,
        descripcion: datos.service_descripcion
    }
} 


//// Simulación de una respuesta externa y transformación al modelo interno.
const respuestasAPI: ViajeDTO[] = [{
    service_id: 1,
    service_destino: 'Lago San Roque',
    service_pais: 'Argentina',
    service_fechaDeInicio: '2024-06-01',
    service_fechaDeFin: '2024-06-10',
    service_estado: 'realizado',
    service_descripcion: 'Visita guiada al lago San Roque'
}]

export const viajesImportados: Viaje[] = respuestasAPI.map(viaje => mapearViajeDTO(viaje));