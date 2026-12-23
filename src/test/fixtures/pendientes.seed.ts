import { TLALPAN } from '@/lib/municipio'
import type { Pendiente } from '@/types/ficha'

const DEMO: Omit<Pendiente, 'municipio'>[] = [
  {
    id: 'TLP-0027',
    nombre: 'Foro Alterno La Bodeguita',
    categoria: 'hibrido',
    formalidad: 'emergente',
    lon: -99.1594,
    lat: 19.2874,
    colonia: 'Tlalpan Centro',
    disciplinas: ['Teatro', 'Performance'],
    obra: 'Teatro experimental, performance',
    anio: 2024,
    descripcion:
      'Bodega reconvertida en foro de veinte butacas. Programa teatro experimental de martes a jueves y presta el espacio a compañías jóvenes sin costo.',
    comunidades: ['escenicas', 'comunitaria'],
    ingresos: 'Menos de 500 mil MXN',
    contacto: {
      correo: 'labodeguitaforo@gmail.com',
      telefono: '55 2020 4411',
      web: '@labodeguita.foro',
      visibilidad: 'publico',
    },
    especificos: {
      aforo: '20 personas',
      acceso: 'Público · cooperación',
      horario: 'Mar a jue, 19:00–22:00',
      accesibilidad: 'Un escalón de acceso',
    },
    necesidades: ['Busca: butacas'],
    vinculos: [],
    estado: 'pendiente',
    motivo: 'Registro nuevo · sin verificar',
    historial: [
      {
        autor: 'Luis Ángel Cortés (autorregistro)',
        fecha: '2026-05-02',
        texto: 'Autorregistro enviado. Espera revisión.',
        tipo: 'alta',
      },
    ],
  },
  {
    id: 'TLP-0028',
    nombre: 'Casa Frissac Tlalpan',
    categoria: 'espacio',
    formalidad: 'formal',
    lon: -99.1663,
    lat: 19.2891,
    colonia: 'Tlalpan Centro',
    disciplinas: ['Artes visuales'],
    obra: 'Exposiciones',
    anio: 1900,
    descripcion:
      'Centro cultural en el centro de Tlalpan con exposiciones temporales y actividades para público general.',
    comunidades: ['visuales', 'patrimonio'],
    ingresos: '1–5 M MXN',
    contacto: { correo: 'casafrissac@gmail.com', telefono: '', web: '', visibilidad: 'publico' },
    especificos: {
      aforo: '200 personas',
      acceso: 'Público · gratuito',
      horario: 'Mar a dom',
      accesibilidad: 'Rampa',
    },
    necesidades: [],
    vinculos: [],
    estado: 'pendiente',
    motivo: 'Posible duplicado de TLP-0001',
    duplicadoDe: 'TLP-0001',
    historial: [
      {
        autor: 'Visitante anónimo',
        fecha: '2026-05-04',
        texto: 'Autorregistro enviado.',
        tipo: 'alta',
      },
    ],
  },
  {
    id: 'TLP-0029',
    nombre: 'Escuela de Circo Volantín',
    categoria: 'colectivo',
    formalidad: 'emergente',
    lon: -99.1802,
    lat: 19.2688,
    colonia: 'San Pedro Mártir',
    disciplinas: ['Circo', 'Formación'],
    obra: 'Clases de acrobacia y malabar',
    anio: 2023,
    descripcion:
      'Ocho instructores dan clase de acrobacia aérea y malabar en un predio prestado. Trabajan con ochenta niñas y niños de San Pedro Mártir en horario extraescolar.',
    comunidades: ['escenicas', 'educacion', 'comunitaria'],
    ingresos: 'Menos de 500 mil MXN',
    contacto: {
      correo: 'circovolantin@gmail.com',
      telefono: '55 3344 5566',
      web: '@circo.volantin',
      visibilidad: 'registrados',
    },
    especificos: { integrantes: '8 integrantes', conformacion: '2023', figura: 'Sin figura jurídica' },
    necesidades: ['Busca: colchonetas', 'Busca: predio permanente'],
    vinculos: [],
    estado: 'pendiente',
    motivo: 'Registro nuevo · sin verificar',
    historial: [
      {
        autor: 'Circo Volantín (autorregistro)',
        fecha: '2026-05-05',
        texto: 'Autorregistro enviado.',
        tipo: 'alta',
      },
    ],
  },
]

export const PENDIENTES: Pendiente[] = DEMO.map((p) => ({ ...p, municipio: TLALPAN }))
