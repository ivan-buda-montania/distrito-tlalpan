import { Palette, Drama, Music, BookOpen, Landmark, Settings, GraduationCap, Users } from 'lucide-react'
import type { Comunidad } from '@/types/taxonomy'

export const COMUNIDADES: Comunidad[] = [
  { id: 'visuales', nombre: 'Artes visuales y plásticas', icon: Palette },
  { id: 'escenicas', nombre: 'Artes escénicas', icon: Drama },
  { id: 'musica', nombre: 'Música', icon: Music },
  { id: 'literatura', nombre: 'Literatura y oralidad', icon: BookOpen },
  { id: 'patrimonio', nombre: 'Patrimonio y memoria', icon: Landmark },
  { id: 'gestion', nombre: 'Gestión cultural', icon: Settings },
  { id: 'educacion', nombre: 'Educación y formación', icon: GraduationCap },
  { id: 'comunitaria', nombre: 'Cultura comunitaria', icon: Users },
]

export const COMUNIDAD_BY_ID = Object.fromEntries(COMUNIDADES.map((c) => [c.id, c])) as Record<
  Comunidad['id'],
  Comunidad
>
