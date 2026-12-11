import type {EntradaDeDiarioViaje, ImagenViaje, LinkViaje, Viaje, ViajePlanificado, ViajeRealizado} from '../models/viaje.ts';

function esFechaValida(fecha: Date): boolean {
    return fecha instanceof Date && !Number.isNaN(fecha.getTime());
}

function validarViaje(viaje: Viaje): boolean {
    return Number.isInteger(viaje.id)
        && viaje.destino.trim().length > 0
        && viaje.pais.trim().length > 0
        && esFechaValida(viaje.fechaDeInicio)
        && esFechaValida(viaje.fechaDeFin)
        && viaje.fechaDeInicio <= viaje.fechaDeFin
        && ['planificado', 'realizado', 'cancelado'].includes(viaje.estado);
}

function validarDiario(entrada: EntradaDeDiarioViaje): boolean {
    return esFechaValida(entrada.fecha) && entrada.contenido.trim().length > 0;
}

function validarImagen(imagen: ImagenViaje): boolean {
    return imagen.url.trim().length > 0 && (imagen.fecha === undefined || esFechaValida(imagen.fecha));
}

function validarLink(link: LinkViaje): boolean {
    return link.titulo.trim().length > 0 && link.url.trim().length > 0;
}

export function validarViajePlanificado(viaje: ViajePlanificado): boolean {
    return validarViaje(viaje)
        && (viaje.links === undefined || viaje.links.every(validarLink))
        && (viaje.presupuesto === undefined || (Number.isFinite(viaje.presupuesto) && viaje.presupuesto >= 0));
}

export function validarViajeRealizado(viaje: ViajeRealizado): boolean {
    return validarViaje(viaje)
        && (viaje.imagenes === undefined || viaje.imagenes.every(validarImagen))
        && (viaje.diario === undefined || viaje.diario.every(validarDiario));
}
