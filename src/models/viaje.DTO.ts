import type { EstadoViaje } from './viaje.ts';

// Simulacion de datos recibidos desde un servicio externo
export interface ViajeDTO {
    service_id: number;
    service_destino: string;
    service_pais: string;
    service_fechaDeInicio: string;
    service_fechaDeFin: string;
    service_estado: EstadoViaje;
    service_descripcion?: string;
}
