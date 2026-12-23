import type { StateCreator } from 'zustand'
import type { AppState } from '@/store'
import type { Ficha, Pendiente } from '@/types/ficha'
import type { Edicion, Reporte } from '@/types/moderation'

/**
 * Fuente única de fichas/pendientes/ediciones/reportes — la leen Mapa,
 * Directorio y Moderación por igual, así que vive a nivel raíz del store en
 * vez de anidada bajo `features/moderation`. Solo expone acciones de bajo
 * nivel; el flujo de negocio (aprobar/rechazar/fusionar/exportar) vive en
 * `services/`, no aquí.
 */
export interface DataSlice {
  /** Lugares del DENUE de las entidades ya abiertas, más los registrados en la app. */
  fichas: Ficha[]
  /** Claves de entidad cuyos lugares ya están en `fichas`. */
  entidadesCargadas: ReadonlySet<string>
  pendientes: Pendiente[]
  /** Solicitudes rechazadas, con su motivo — auditable en vez de simplemente descartadas. */
  rechazadas: Pendiente[]
  ediciones: Edicion[]
  reportes: Reporte[]
  nextFichaSeq: number

  takeNextFichaSeq: () => number
  addPendingFicha: (ficha: Pendiente) => void
  removePendiente: (id: string) => void
  addRechazada: (ficha: Pendiente) => void
  addFicha: (ficha: Ficha) => void
  agregarEntidades: (nuevas: ReadonlyMap<string, Ficha[]>) => void
  updateFicha: (id: string, patch: Partial<Ficha> | ((ficha: Ficha) => Ficha)) => void
  addEdicion: (edicion: Edicion) => void
  removeEdicion: (id: string) => void
  addReporte: (reporte: Reporte) => void
  updateReporte: (id: string, patch: Partial<Reporte>) => void
}

export const createDataSlice: StateCreator<AppState, [], [], DataSlice> = (set, get) => ({
  fichas: [],
  entidadesCargadas: new Set(),
  pendientes: [],
  rechazadas: [],
  ediciones: [],
  reportes: [],
  nextFichaSeq: 1,

  takeNextFichaSeq: () => {
    const seq = get().nextFichaSeq
    set({ nextFichaSeq: seq + 1 })
    return seq
  },

  addPendingFicha: (ficha) => set((s) => ({ pendientes: [...s.pendientes, ficha] })),
  removePendiente: (id) => set((s) => ({ pendientes: s.pendientes.filter((p) => p.id !== id) })),
  addRechazada: (ficha) => set((s) => ({ rechazadas: [...s.rechazadas, ficha] })),
  addFicha: (ficha) => set((s) => ({ fichas: [...s.fichas, ficha] })),
  agregarEntidades: (nuevas) =>
    set((s) => {
      const faltan = [...nuevas].filter(([id]) => !s.entidadesCargadas.has(id))
      if (faltan.length === 0) return s
      return {
        fichas: s.fichas.concat(...faltan.map(([, fichas]) => fichas)),
        entidadesCargadas: new Set([...s.entidadesCargadas, ...faltan.map(([id]) => id)]),
      }
    }),
  updateFicha: (id, patch) =>
    set((s) => ({
      fichas: s.fichas.map((f) =>
        f.id === id ? (typeof patch === 'function' ? patch(f) : { ...f, ...patch }) : f,
      ),
    })),

  addEdicion: (edicion) => set((s) => ({ ediciones: [...s.ediciones, edicion] })),
  removeEdicion: (id) => set((s) => ({ ediciones: s.ediciones.filter((e) => e.id !== id) })),

  addReporte: (reporte) => set((s) => ({ reportes: [...s.reportes, reporte] })),
  updateReporte: (id, patch) =>
    set((s) => ({ reportes: s.reportes.map((r) => (r.id === id ? { ...r, ...patch } : r)) })),
})
