interface Diario {
    fecha: Date;
    contenido: string;
}

interface Imagen {
    fecha?: Date;
    contenido: string;
}

export interface Viaje {
    id: number;
    destino: string;
    pais: string;
    fechaDeInicio: Date;
    fechaDeFin: Date;
    estado: 'planificado' | 'realizado' | 'cancelado';
    descripcion?: string;
    
    // Recuerdos del viaje
    diario?: Diario[];
    imagenes?: Imagen[];
}

