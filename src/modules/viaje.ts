interface Diario {
    fecha: Date;
    contenido: string;
}

interface Imagen {
    fecha?: Date;
    contenido: string;
}

type EstadoViaje = "planificado" | "realizado" | "cancelado";

export interface Viaje {
    readonly id: number;
    destino: string;
    pais: string;
    fechaDeInicio: Date;
    fechaDeFin: Date;
    estado: EstadoViaje;
    descripcion?: string;
    
    // Recuerdos del viaje
    diario?: Diario[];
    imagenes?: Imagen[];
}

