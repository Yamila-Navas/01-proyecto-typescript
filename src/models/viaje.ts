export interface EntradaDiarioViaje {
    readonly fecha: Date;
    contenido: string;
}

export interface ImagenViaje {
    fecha?: Date;
    url: string;
}

export interface LinkViaje {
    titulo: string;
    url: string;
    descripcion?: string;
}

export type EstadoViaje = "planificado" | "realizado" | "cancelado";

export interface Viaje {
    readonly id: number;
    destino: string;
    pais: string;
    fechaDeInicio: Date;
    fechaDeFin: Date;
    descripcion?: string;
    estado: EstadoViaje;
    
    links?: LinkViaje[];
    presupuesto?: number;
    diario?: EntradaDiarioViaje[];
    imagenes?: ImagenViaje[];
}

// no necesito esto para lo que quiero hacer
// export interface ViajePlanificado extends Viaje {
//     links?: LinkViaje[];
//     presupuesto?: number;
// }

// export interface ViajeRealizado extends Viaje {
//     diario?: EntradaDeDiarioViaje[];
//     imagenes?: ImagenViaje[];
// }

// export interface ViajeCancelado extends Viaje {
//     motivoCancelacion?: string;
// }