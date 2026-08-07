import type { CategoriaId } from '@/types/taxonomy'
import type { Especificos } from '@/types/ficha'

export interface CampoEspecifico {
  key: keyof Especificos
  label: string
}

/**
 * Qué campos de `especificos` mostrar según la categoría — decide de una
 * vez el subconjunto que rellena tanto el panel de ficha (lectura) como el
 * Paso 3 del asistente de registro (escritura, Fase 8).
 */
export const ESPECIFICOS_FIELDS_BY_CATEGORIA: Record<CategoriaId, CampoEspecifico[]> = {
  espacio: [
    { key: 'aforo', label: 'Aforo' },
    { key: 'acceso', label: 'Acceso' },
    { key: 'horario', label: 'Horario' },
    { key: 'accesibilidad', label: 'Accesibilidad' },
  ],
  hibrido: [
    { key: 'aforo', label: 'Aforo' },
    { key: 'acceso', label: 'Acceso' },
    { key: 'horario', label: 'Horario' },
    { key: 'accesibilidad', label: 'Accesibilidad' },
  ],
  colectivo: [
    { key: 'integrantes', label: 'Integrantes' },
    { key: 'conformacion', label: 'Año de conformación' },
    { key: 'figura', label: 'Figura jurídica' },
  ],
  academia: [
    { key: 'programas', label: 'Programas' },
    { key: 'vinculo', label: 'Vínculo' },
  ],
  programa: [
    { key: 'programas', label: 'Programas' },
    { key: 'vinculo', label: 'Vínculo' },
  ],
  creador: [],
}
