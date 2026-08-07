import { User, Users, Landmark, Home, GraduationCap, Calendar } from 'lucide-react'
import type { Categoria, Formalidad } from '@/types/taxonomy'

export const CATEGORIAS: Categoria[] = [
  {
    id: 'creador',
    nombre: 'Creadores individuales',
    color: '#5AA9FF',
    icon: User,
    descripcion: 'Artistas, gestores, editores',
  },
  {
    id: 'colectivo',
    nombre: 'Colectivos e iniciativas',
    color: '#F97B2F',
    icon: Users,
    descripcion: 'Grupos autogestivos sin figura formal',
  },
  {
    id: 'espacio',
    nombre: 'Espacios e infraestructura',
    color: '#1668D9',
    icon: Landmark,
    descripcion: 'Museos, foros, centros culturales',
  },
  {
    id: 'hibrido',
    nombre: 'Espacios híbridos',
    color: '#E2571F',
    icon: Home,
    descripcion: 'Talleres, patios, espacios reconvertidos',
  },
  {
    id: 'academia',
    nombre: 'Instituciones y academia',
    color: '#0B3B7A',
    icon: GraduationCap,
    descripcion: 'Universidades, escuelas, instituciones',
  },
  {
    id: 'programa',
    nombre: 'Iniciativas y programas',
    color: '#FFB04D',
    icon: Calendar,
    descripcion: 'Ferias, festivales, redes',
  },
]

export const CATEGORIA_BY_ID = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c])) as Record<
  Categoria['id'],
  Categoria
>

export const FORMALIDADES: Formalidad[] = [
  { id: 'formal', nombre: 'Formal', color: '#0B3B7A' },
  { id: 'hibrido', nombre: 'Híbrido', color: '#1668D9' },
  { id: 'emergente', nombre: 'Emergente', color: '#E2571F' },
]

export const FORMALIDAD_BY_ID = Object.fromEntries(FORMALIDADES.map((f) => [f.id, f])) as Record<
  Formalidad['id'],
  Formalidad
>
