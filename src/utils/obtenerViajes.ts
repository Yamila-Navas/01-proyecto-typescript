import type { EstadoViaje, Viaje } from '../models/viaje.ts'
import { validarViaje } from '../utils/validar-viajes';


/// Devuelve los viajes de la colección que coinciden con el estado indicado
export function filtrarViajesPorEstado(
  viajes: Viaje[],
  estado: EstadoViaje
): (Viaje)[] {
  return viajes.filter((viaje) => viaje.estado === estado);
}


/// voy a filtrar solo los que realizaron que tienen imagenes para mostrar en el muro, tambien lo valido
export function filtrarViajesMural(
    viajes:Viaje[]
): (Viaje)[] {
    return viajes.filter(
    viaje => viaje.estado === 'realizado' && viaje.imagenes !== undefined && viaje.imagenes.length > 0 && validarViaje(viaje)
);
}

