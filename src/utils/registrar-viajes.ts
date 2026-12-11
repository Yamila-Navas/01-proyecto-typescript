import type { EstadoViaje, ViajePlanificado, ViajeRealizado } from '../models/viaje.ts'

export const viajesPlanificados: ViajePlanificado[] = [
  {
    id: 1,
    destino: 'París',
    pais: 'Francia',
    fechaDeInicio: new Date('2024-06-01'),
    fechaDeFin: new Date('2024-06-10'),
    estado: 'planificado',
    descripcion: 'Visita a la Torre Eiffel y al Louvre.',
    links: [
      {
        titulo: 'hotel paris',
        url: 'https://www.booking.com/hotel/fr/paris.html',
        descripcion: 'Hotel recomendado cerca de la Torre Eiffel.'
      },
      {
        titulo: 'Vuelo a París',
        url: 'https://www.airfrance.com/',
        descripcion: 'Vuelo directo desde tu ciudad a París.'
      }
    ],
    presupuesto: 2500
  },

  {
    id: 4,
    destino: 'Roma',
    pais: 'Italia',
    fechaDeInicio: new Date('2024-09-10'),
    fechaDeFin: new Date('2024-09-20'),
    estado: 'planificado',
    descripcion: 'Recorrido por el Coliseo y la Ciudad del Vaticano.'
  },
  {
    id: 5,
    destino: 'Sídney',
    pais: 'Australia',
    fechaDeInicio: new Date('2024-10-01'),
    fechaDeFin: new Date('2024-10-10'),
    estado: 'planificado',
    descripcion: 'Exploración de la Ópera de Sídney y las playas.',
    links: [
      {
        titulo: 'hotel sidney',
        url: 'https://www.booking.com/hotel/au/sydney.html',
        descripcion: 'Hotel recomendado cerca de la Ópera de Sídney.'
      },
      {
        titulo: 'Vuelo a Sídney',
        url: 'https://www.qantas.com/',
        descripcion: 'Vuelo directo desde tu ciudad a Sídney.'
      }
    ],
    presupuesto: 3000
  }
]


export const viajesRealizados: ViajeRealizado[] = [
    {
    id: 2,
    destino: 'Tokio',
    pais: 'Japón',
    fechaDeInicio: new Date('2024-07-15'),
    fechaDeFin: new Date('2024-07-25'),
    estado: 'realizado',
    descripcion: 'Exploración de la cultura japonesa y sus templos.',
    diario: [
      {
        fecha: new Date('2024-07-16'),
        contenido: 'Hoy visite el templo Senso-ji y me senti transportado a otra epoca.'
      },
      {
        fecha: new Date('2024-07-17'),
        contenido: 'Probé sushi fresco en Tsukiji y fue una experiencia culinaria inolvidable.'
      }
    ],
    imagenes: [
      {
        fecha: new Date('2024-07-16'),
        url: '/img-viajes/tokio-1.jpeg'
      },
      {
        fecha: new Date('2024-07-17'),
        url: '/img-viajes/tokio-2.jpeg'
      },
      {
        fecha: new Date('2024-07-16'),
        url: '/img-viajes/tokio-3.jpeg'
      },
      {
        fecha: new Date('2024-07-17'),
        url: '/img-viajes/tokio-4.jpeg'
      },
      {
        fecha: new Date('2024-07-16'),
        url: '/img-viajes/tokio-5.webp'
      }
    ]
  },
  {
    id: 3,
    destino: 'Nueva York',
    pais: 'Estados Unidos',
    fechaDeInicio: new Date('2024-08-05'),
    fechaDeFin: new Date('2024-08-15'),
    estado: 'realizado',
    descripcion: 'Visita a la Estatua de la Libertad y Times Square.',
    diario: [
      {
        fecha: new Date('2024-08-06'),
        contenido: 'Pense algun dia encontrear paz en la ciudad que nunca duerme, pero la energia de Nueva York es contagiosa.'
      },
      {
        fecha: new Date('2024-08-07'),
        contenido: 'sali a caminar por Central Park y me encontre con un grupo de musicos callejeros que tocaban jazz, fue una experiencia unica.'
      }
    ],
    imagenes: [
      {
        fecha: new Date('2024-08-06'),
        url: '/img-viajes/ny-1.jpeg'
      },
      {
        fecha: new Date('2024-08-07'),
        url: '/img-viajes/ny-2.jpeg'
      },
      {
        fecha: new Date('2024-08-06'),
        url: '/img-viajes/ny-3.jpeg'
      },
      {
        fecha: new Date('2024-08-07'),
        url: '/img-viajes/ny-4.jpeg'
      },
      {
        fecha: new Date('2024-08-06'),
        url: '/img-viajes/ny-5.avif'
      },
      {
        fecha: new Date('2024-08-07'),
        url: '/img-viajes/ny-6.jpeg'
      }
    ] 
  }
]

/// Devuelve los viajes de la colección que coinciden con el estado indicado
export function filtrarViajesPorEstado(
  viajes: ViajePlanificado[] | ViajeRealizado[],
  estado: EstadoViaje
): (ViajePlanificado | ViajeRealizado)[] {
  return viajes.filter((viaje) => viaje.estado === estado);
}
