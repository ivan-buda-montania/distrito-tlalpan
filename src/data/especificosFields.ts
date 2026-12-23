import type { CategoriaId } from '@/types/taxonomy'
import type { Especificos } from '@/types/ficha'

export interface CampoEspecifico {
  key: keyof Especificos
  /** Nombre del dato en el panel de ficha. */
  label: string
  /** Cómo se pregunta en el formulario, con un ejemplo de respuesta. */
  pregunta: string
  ejemplo: string
}

const AFORO: CampoEspecifico = {
  key: 'aforo',
  label: 'Aforo',
  pregunta: '¿Cuántas personas caben?',
  ejemplo: '60 personas',
}
const ACCESO: CampoEspecifico = {
  key: 'acceso',
  label: 'Acceso',
  pregunta: '¿Quién puede entrar y cuánto cuesta?',
  ejemplo: 'Todos, es gratis',
}
const HORARIO: CampoEspecifico = {
  key: 'horario',
  label: 'Horario',
  pregunta: '¿Qué días y a qué hora abre?',
  ejemplo: 'Lunes a viernes, 10:00 a 18:00',
}
const ACCESIBILIDAD: CampoEspecifico = {
  key: 'accesibilidad',
  label: 'Accesibilidad',
  pregunta: '¿Se puede entrar en silla de ruedas?',
  ejemplo: 'Sí, hay rampa y baño adaptado',
}
const INTEGRANTES: CampoEspecifico = {
  key: 'integrantes',
  label: 'Integrantes',
  pregunta: '¿Cuántas personas son en el grupo?',
  ejemplo: '12 personas',
}
const CONFORMACION: CampoEspecifico = {
  key: 'conformacion',
  label: 'Año de conformación',
  pregunta: '¿En qué año se juntó el grupo?',
  ejemplo: '2015',
}
const FIGURA: CampoEspecifico = {
  key: 'figura',
  label: 'Figura jurídica',
  pregunta: '¿El grupo está registrado legalmente? ¿Cómo?',
  ejemplo: 'Asociación civil, cooperativa, todavía no',
}
const PROGRAMAS: CampoEspecifico = {
  key: 'programas',
  label: 'Programas',
  pregunta: '¿Qué actividades o clases ofrecen?',
  ejemplo: 'Conciertos, cursos, caminatas',
}
const VINCULO: CampoEspecifico = {
  key: 'vinculo',
  label: 'Vínculo',
  pregunta: '¿Con quién trabajan?',
  ejemplo: 'Escuelas, vecinos, otros grupos',
}

/**
 * Qué campos de `especificos` mostrar según la categoría — decide de una
 * vez el subconjunto que rellena tanto el panel de ficha (lectura) como el
 * Paso 3 del asistente de registro (escritura, Fase 8).
 */
export const ESPECIFICOS_FIELDS_BY_CATEGORIA: Record<CategoriaId, CampoEspecifico[]> = {
  espacio: [AFORO, ACCESO, HORARIO, ACCESIBILIDAD],
  hibrido: [AFORO, ACCESO, HORARIO, ACCESIBILIDAD],
  colectivo: [INTEGRANTES, CONFORMACION, FIGURA],
  academia: [PROGRAMAS, VINCULO],
  programa: [PROGRAMAS, VINCULO],
  negocio: [ACCESO, HORARIO, ACCESIBILIDAD],
  creador: [],
}
