import type { StateCreator } from 'zustand'
import type { AppState } from '@/store'
import type { CategoriaId, ComunidadId, FormalidadId, Visibilidad } from '@/types/taxonomy'
import type { Especificos, Municipio } from '@/types/ficha'
import { TLALPAN_CENTER } from '@/map/style'
import { INGRESOS_OPCIONES } from '@/features/wizard/constants'

export type WizardStep = 1 | 2 | 3 | 4
export type PrecisionMode = 'exacta' | 'colonia'

export interface WizardDraft {
  categoria: CategoriaId | null
  nombre: string
  /** Texto libre separado por comas — se normaliza a `string[]` al enviar. */
  disciplinas: string
  obra: string
  descripcion: string
  /** Año como texto de formulario — se valida/convierte a número al enviar. */
  anio: string
  ingresos: string
  comunidades: Set<ComunidadId>
  formalidad: FormalidadId | null
  especificos: Especificos
  lon: number
  lat: number
  /** `null` hasta que se elige: no se adivina. */
  municipio: Municipio | null
  colonia: string
  precisionMode: PrecisionMode
  correo: string
  telefono: string
  web: string
  visibilidadContacto: Visibilidad
  acepta: boolean
}

function nuevoBorrador(): WizardDraft {
  return {
    categoria: null,
    nombre: '',
    disciplinas: '',
    obra: '',
    descripcion: '',
    anio: '',
    ingresos: INGRESOS_OPCIONES[0],
    comunidades: new Set(),
    formalidad: null,
    especificos: {},
    lon: TLALPAN_CENTER[0],
    lat: TLALPAN_CENTER[1],
    municipio: null,
    colonia: '',
    precisionMode: 'exacta',
    correo: '',
    telefono: '',
    web: '',
    visibilidadContacto: 'publico',
    acepta: false,
  }
}

export interface WizardSlice {
  wizardStep: WizardStep
  wizardDraft: WizardDraft

  setWizardStep: (step: WizardStep) => void
  updateWizardDraft: (patch: Partial<WizardDraft>) => void
  toggleWizardComunidad: (id: ComunidadId) => void
  resetWizard: () => void
}

export const createWizardSlice: StateCreator<AppState, [], [], WizardSlice> = (set) => ({
  wizardStep: 1,
  wizardDraft: nuevoBorrador(),

  setWizardStep: (step) => set({ wizardStep: step }),
  updateWizardDraft: (patch) => set((s) => ({ wizardDraft: { ...s.wizardDraft, ...patch } })),
  toggleWizardComunidad: (id) =>
    set((s) => {
      const next = new Set(s.wizardDraft.comunidades)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return { wizardDraft: { ...s.wizardDraft, comunidades: next } }
    }),
  resetWizard: () => set({ wizardStep: 1, wizardDraft: nuevoBorrador() }),
})
