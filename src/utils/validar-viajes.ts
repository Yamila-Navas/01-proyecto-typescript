import type {EntradaDiarioViaje, ImagenViaje, LinkViaje, Viaje} from '../models/viaje.ts';

export function convertirFechaDate(fecha: string): Date {
    return new Date(fecha.trim())
}

function esFechaValida(fecha: Date): boolean {
    return fecha instanceof Date && !Number.isNaN(fecha.getTime());
}

function validarDestino(destino: string): boolean {
    return destino.trim().length >= 3;
}

function validarPais(pais: string): boolean {
    return pais.trim().length >= 3;
}

function validarFechas(fechaDeInicio: Date, fechaDeFin: Date): boolean {
    return esFechaValida(fechaDeInicio)
        && esFechaValida(fechaDeFin)
        && fechaDeInicio <= fechaDeFin;
}

function validarDiario(entrada: EntradaDiarioViaje): boolean {
    return esFechaValida(entrada.fecha) && entrada.contenido.trim().length > 0;
}

function validarImagen(imagen: ImagenViaje): boolean {
    return imagen.url.trim().length > 0 && (imagen.fecha === undefined || esFechaValida(imagen.fecha));
}

function validarLink(link: LinkViaje): boolean {
    return link.titulo.trim().length > 0 && link.url.trim().length > 0;
}

///Devuelve el motivo del primer dato invalido o null si el viaje es válido
export function obtenerErrorViaje(viaje: Viaje): string | null {
    if (!Number.isInteger(viaje.id)) {
        return 'El identificador del viaje no es valido.';
    }
    if (!validarDestino(viaje.destino)) {
        return 'El destino debe tener al menos 3 caracteres.';
    }
    if (!validarPais(viaje.pais)) {
        return 'El pais debe tener al menos 3 caracteres.';
    }
    if (!validarFechas(viaje.fechaDeInicio, viaje.fechaDeFin)) {
        return 'Revisa las fechas: deben ser validas y la fecha de inicio no puede ser posterior a la fecha de fin.';
    }
    if (!['planificado', 'realizado', 'cancelado'].includes(viaje.estado)) {
        return 'El estado del viaje no es valido.';
    }
    if (viaje.links?.some((link) => !validarLink(link))) {
        return 'Cada enlace debe tener un titulo y una url.';
    }
    if (viaje.presupuesto !== undefined && (!Number.isFinite(viaje.presupuesto) || viaje.presupuesto < 0)) {
        return 'El presupuesto debe ser un numero igual o mayor que cero.';
    }
    if (viaje.imagenes?.some((imagen) => !validarImagen(imagen))) {
        return 'Cada imagen debe tener una URL y una fecha válida, si se indico.';
    }
    if (viaje.diario?.some((entrada) => !validarDiario(entrada))) {
        return 'Cada entrada del diario debe tener una fecha valida y contenido.';
    }

    return null;
}

export function validarViaje(viaje: Viaje): boolean {
    return obtenerErrorViaje(viaje) === null;
}
