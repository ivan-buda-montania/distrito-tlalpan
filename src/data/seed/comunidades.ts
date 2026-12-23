import { Palette, Drama, Music, BookOpen, Landmark, PartyPopper, GraduationCap, Users, Clapperboard } from 'lucide-react'
import type { Comunidad } from '@/types/taxonomy'

/**
 * `nombre` es el término oficial (formularios, moderación, exportaciones);
 * `nombreFacil` y `frase` son los que ve el público en la portada y el mapa.
 */
export const COMUNIDADES: Comunidad[] = [
  {
    id: 'visuales',
    nombre: 'Artes visuales y plásticas',
    nombreFacil: 'Dibujo y arte',
    frase: 'Pinta, dibuja y haz figuras',
    color: '#D6336C',
    imagen: '/actividades/visuales.webp',
    credito: {
      titulo: 'Mexico City 31 March 2019 (114)',
      autor: 'Carl Campbell',
      fuente: 'https://www.flickr.com/photos/10404073@N05/47954894786',
      licencia: 'CC BY 2.0',
      licenciaUrl: 'https://creativecommons.org/licenses/by/2.0/',
    },
    icon: Palette,
  },
  {
    id: 'escenicas',
    nombre: 'Artes escénicas',
    nombreFacil: 'Teatro y danza',
    frase: 'Actúa, baila y ve funciones',
    color: '#8B3FD9',
    imagen: '/actividades/escenicas.webp',
    credito: {
      titulo: 'MX MM Ballet Folklórico Mexicano',
      autor: 'Secretaría de Cultura CDMX',
      fuente: 'https://commons.wikimedia.org/wiki/File:MX_MM_BALLET_FOLKL%C3%93RICO_MEXICANO.jpg',
      licencia: 'CC BY-SA 2.0',
      licenciaUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    },
    icon: Drama,
  },
  {
    id: 'musica',
    nombre: 'Música',
    nombreFacil: 'Música',
    frase: 'Canta, toca y escucha',
    color: '#1668D9',
    imagen: '/actividades/musica.webp',
    credito: {
      titulo: 'MX AH Encuentro de Son Jarocho',
      autor: 'Secretaría de Cultura CDMX',
      fuente: 'https://www.flickr.com/photos/113756879@N03/26035520293',
      licencia: 'CC BY-SA 2.0',
      licenciaUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    },
    icon: Music,
  },
  {
    id: 'literatura',
    nombre: 'Literatura y oralidad',
    nombreFacil: 'Cuentos y libros',
    frase: 'Lee y escucha historias',
    color: '#0B7F79',
    imagen: '/actividades/literatura.webp',
    credito: {
      titulo: 'MEX AN Inuauguracion Feria Libro Mineria',
      autor: 'Secretaría de Cultura CDMX',
      fuente: 'https://www.flickr.com/photos/113756879@N03/12644492195',
      licencia: 'CC BY-SA 2.0',
      licenciaUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    },
    icon: BookOpen,
  },
  {
    id: 'patrimonio',
    nombre: 'Patrimonio y memoria',
    nombreFacil: 'Historia y tradiciones',
    frase: 'Descubre cómo se vivía antes',
    color: '#B4530A',
    imagen: '/actividades/patrimonio.webp',
    credito: {
      titulo: 'Pirámide de Cuicuilco al Sur del Distrito Federal',
      autor: 'Felipe huerta hdez',
      fuente: 'https://commons.wikimedia.org/wiki/File:Pir%C3%A1mide_de_Cuicuilco_al_Sur_del_Distrito_Federal.jpg',
      licencia: 'CC BY-SA 3.0',
      licenciaUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    icon: Landmark,
  },
  {
    id: 'gestion',
    nombre: 'Gestión cultural',
    nombreFacil: 'Organizar eventos',
    frase: 'Conoce a quienes los preparan',
    color: '#4B5A75',
    imagen: '/actividades/gestion.webp',
    credito: {
      titulo: 'MEX AC Concierto OTCM en Mega Ofrenda de Muertos Zócalo',
      autor: 'Secretaría de Cultura CDMX',
      fuente: 'https://www.flickr.com/photos/113756879@N03/15511990799',
      licencia: 'CC BY-SA 2.0',
      licenciaUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    },
    icon: PartyPopper,
  },
  {
    id: 'educacion',
    nombre: 'Educación y formación',
    nombreFacil: 'Clases y talleres',
    frase: 'Aprende algo nuevo',
    color: '#2B8A3E',
    imagen: '/actividades/educacion.webp',
    credito: {
      titulo: 'MX TV Taller Lectura para Mamás y Bebes',
      autor: 'Secretaría de Cultura CDMX',
      fuente: 'https://www.flickr.com/photos/113756879@N03/33838404634',
      licencia: 'CC BY-SA 2.0',
      licenciaUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    },
    icon: GraduationCap,
  },
  {
    id: 'comunitaria',
    nombre: 'Cultura comunitaria',
    nombreFacil: 'Entre vecinos',
    frase: 'Haz cosas con tu barrio',
    color: '#C92A2A',
    imagen: '/actividades/comunitaria.webp',
    credito: {
      titulo: 'OV Verbena Navideña',
      autor: 'Secretaría de Cultura CDMX',
      fuente: 'https://www.flickr.com/photos/113756879@N03/52574426437',
      licencia: 'CC BY 2.0',
      licenciaUrl: 'https://creativecommons.org/licenses/by/2.0/',
    },
    icon: Users,
  },
  {
    id: 'medios',
    nombre: 'Cine, fotografía, radio y televisión',
    nombreFacil: 'Cine, foto y radio',
    frase: 'Ve películas y toma fotos',
    color: '#5F6F00',
    imagen: '/actividades/medios.webp',
    credito: {
      titulo: 'Cabina de radio',
      autor: 'Adrián Cerón',
      fuente: 'https://commons.wikimedia.org/wiki/File:Cabina_de_radio.JPG',
      licencia: 'CC BY-SA 4.0',
      licenciaUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    icon: Clapperboard,
  },
]

export const COMUNIDAD_BY_ID = Object.fromEntries(COMUNIDADES.map((c) => [c.id, c])) as Record<
  Comunidad['id'],
  Comunidad
>
