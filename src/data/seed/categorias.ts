import { User, Users, Landmark, Home, GraduationCap, Calendar, Store } from 'lucide-react'
import type { Categoria, Formalidad } from '@/types/taxonomy'

export const CATEGORIAS: Categoria[] = [
  {
    id: 'creador',
    nombre: 'Creadores individuales',
    nombreFacil: 'Artistas',
    color: '#5AA9FF',
    icon: User,
    descripcion: 'Una persona que hace arte o cultura',
  },
  {
    id: 'colectivo',
    nombre: 'Colectivos e iniciativas',
    nombreFacil: 'Grupos',
    color: '#F97B2F',
    icon: Users,
    descripcion: 'Personas que se juntan a crear',
  },
  {
    id: 'espacio',
    nombre: 'Espacios e infraestructura',
    nombreFacil: 'Museos y foros',
    color: '#1668D9',
    icon: Landmark,
    descripcion: 'Museos, teatros, centros culturales',
  },
  {
    id: 'hibrido',
    nombre: 'Espacios híbridos',
    nombreFacil: 'Talleres y patios',
    color: '#E2571F',
    icon: Home,
    descripcion: 'Casas, patios o fábricas donde ahora hay arte',
  },
  {
    id: 'academia',
    nombre: 'Instituciones y academia',
    nombreFacil: 'Escuelas',
    color: '#0B3B7A',
    icon: GraduationCap,
    descripcion: 'Escuelas, universidades, instituciones',
  },
  {
    id: 'programa',
    nombre: 'Iniciativas y programas',
    nombreFacil: 'Fiestas y ferias',
    color: '#FFB04D',
    icon: Calendar,
    descripcion: 'Fiestas, ferias, festivales, redes',
  },
  {
    id: 'negocio',
    nombre: 'Empresas e industrias creativas',
    nombreFacil: 'Tiendas y estudios',
    color: '#7A4BC2',
    icon: Store,
    descripcion: 'Librerías, estudios de foto, diseño, radio',
  },
]

export const CATEGORIA_BY_ID = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c])) as Record<
  Categoria['id'],
  Categoria
>

export const FORMALIDADES: Formalidad[] = [
  { id: 'formal', nombre: 'Formal', nombreFacil: 'Oficial', ayuda: 'Tiene todos sus papeles', color: '#0B3B7A' },
  { id: 'hibrido', nombre: 'Híbrido', nombreFacil: 'Mixto', ayuda: 'Tiene algunos papeles', color: '#1668D9' },
  { id: 'emergente', nombre: 'Emergente', nombreFacil: 'Por su cuenta', ayuda: 'No tiene papeles', color: '#E2571F' },
]

export const FORMALIDAD_BY_ID = Object.fromEntries(FORMALIDADES.map((f) => [f.id, f])) as Record<
  Formalidad['id'],
  Formalidad
>
