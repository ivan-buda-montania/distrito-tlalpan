import { useAppStore } from '@/store'
import { newInternalId } from '@/lib/ids'
import { ROLE_BY_ID, type Role } from '@/types/role'
import type { Edicion, Reporte, ReporteTipo } from '@/types/moderation'
import type { Ficha } from '@/types/ficha'

/**
 * Ciclo de vida de moderación: envío de ediciones/reportes (Fase 6) y,
 * ampliado en la Fase 9, aprobar/rechazar/fusionar/aplicar edición. Cada
 * función está escrita en forma `async` aunque hoy solo lea/escriba el
 * store de Zustand — así un futuro backend real solo cambia esta capa.
 */

function hoy(): string {
  return new Date().toISOString().slice(0, 10)
}

/** Atribución del "autor" de una acción — no hay identidad real, solo rol de demo. */
export function actorLabel(displayName: string, role: Role): string {
  return displayName === 'Tú' ? `Tú (${ROLE_BY_ID[role].nombre})` : displayName
}

export interface SubmitEdicionParams {
  fichaId: string
  campo: string
  antes: string
  ahora: string
  nota: string
}

export async function submitEdicion(params: SubmitEdicionParams): Promise<Edicion> {
  const { role, displayName, addEdicion } = useAppStore.getState()
  const edicion: Edicion = {
    id: newInternalId(),
    fichaId: params.fichaId,
    campo: params.campo,
    antes: params.antes,
    ahora: params.ahora,
    quien: actorLabel(displayName, role),
    fecha: hoy(),
    nota: params.nota,
  }
  addEdicion(edicion)
  return edicion
}

export interface SubmitReporteParams {
  fichaId: string
  tipo: ReporteTipo
  nota: string
}

export async function submitReporte(params: SubmitReporteParams): Promise<Reporte> {
  const { role, displayName, addReporte } = useAppStore.getState()
  const reporte: Reporte = {
    id: newInternalId(),
    fichaId: params.fichaId,
    tipo: params.tipo,
    nota: params.nota,
    quien: actorLabel(displayName, role),
    fecha: hoy(),
    estado: 'abierto',
  }
  addReporte(reporte)
  return reporte
}

/**
 * Mapa único campo→escritura, compartido por `applyEdicion` y `mergeFicha` —
 * reemplaza el `aplicarEdicion` original, que solo sabía escribir 3 de 7
 * tipos de campo editable (una pérdida de datos silenciosa: la sugerencia
 * se marcaba "aplicada" en el historial pero el dato real nunca cambiaba).
 * Las claves coinciden 1:1 con `CAMPOS` en SuggestEditModal.
 */
const CAMPO_WRITERS: Record<string, (ficha: Ficha, valor: string) => Ficha> = {
  Nombre: (f, v) => ({ ...f, nombre: v }),
  Descripción: (f, v) => ({ ...f, descripcion: v }),
  'Obra / actividad': (f, v) => ({ ...f, obra: v }),
  Colonia: (f, v) => ({ ...f, colonia: v }),
  Correo: (f, v) => ({ ...f, contacto: { ...f.contacto, correo: v } }),
  Teléfono: (f, v) => ({ ...f, contacto: { ...f.contacto, telefono: v } }),
  Web: (f, v) => ({ ...f, contacto: { ...f.contacto, web: v } }),
  Horario: (f, v) => ({ ...f, especificos: { ...f.especificos, horario: v } }),
  Aforo: (f, v) => ({ ...f, especificos: { ...f.especificos, aforo: v } }),
  Disciplinas: (f, v) => ({ ...f, disciplinas: v.split(',').map((s) => s.trim()).filter(Boolean) }),
  Necesidades: (f, v) => ({ ...f, necesidades: v.split(';').map((s) => s.trim()).filter(Boolean) }),
}

function applyCampoWrite(ficha: Ficha, campo: string, valor: string): Ficha {
  const writer = CAMPO_WRITERS[campo]
  return writer ? writer(ficha, valor) : ficha
}

/** Aprueba una ficha pendiente: se publica y queda un registro de quién la aprobó. */
export async function approveFicha(id: string): Promise<void> {
  const { role, displayName, pendientes, removePendiente, addFicha } = useAppStore.getState()
  const pendiente = pendientes.find((p) => p.id === id)
  if (!pendiente) return

  const { motivo: _motivo, duplicadoDe: _duplicadoDe, ...campos } = pendiente
  const ficha: Ficha = {
    ...campos,
    estado: 'publicado',
    historial: [
      ...pendiente.historial,
      {
        autor: actorLabel(displayName, role),
        fecha: hoy(),
        texto: 'Registro aprobado y publicado.',
        tipo: 'aprobacion',
      },
    ],
  }
  removePendiente(id)
  addFicha(ficha)
}

/**
 * Rechaza una ficha pendiente — a diferencia del original, que la
 * descartaba sin dejar rastro, aquí se exige un motivo y el registro se
 * conserva (con su historial) en `rechazadas` para que quede auditable.
 */
export async function rejectFicha(id: string, motivo: string): Promise<void> {
  const { role, displayName, pendientes, removePendiente, addRechazada } = useAppStore.getState()
  const pendiente = pendientes.find((p) => p.id === id)
  if (!pendiente) return

  removePendiente(id)
  addRechazada({
    ...pendiente,
    historial: [
      ...pendiente.historial,
      {
        autor: actorLabel(displayName, role),
        fecha: hoy(),
        texto: `Registro rechazado: ${motivo}`,
        tipo: 'rechazo',
      },
    ],
  })
}

export interface CampoComparado {
  campo: string
  valorDestino: string
  valorDuplicado: string
}

/** Campos "de contenido" comparables entre un duplicado y su ficha destino. */
export function compararParaFusion(destino: Ficha, duplicado: Ficha): CampoComparado[] {
  const pares: [string, string, string][] = [
    ['Nombre', destino.nombre, duplicado.nombre],
    ['Descripción', destino.descripcion, duplicado.descripcion],
    ['Obra / actividad', destino.obra, duplicado.obra],
    ['Colonia', destino.colonia, duplicado.colonia],
    ['Correo', destino.contacto.correo ?? '', duplicado.contacto.correo ?? ''],
    ['Teléfono', destino.contacto.telefono ?? '', duplicado.contacto.telefono ?? ''],
    ['Web', destino.contacto.web ?? '', duplicado.contacto.web ?? ''],
    ['Disciplinas', destino.disciplinas.join(', '), duplicado.disciplinas.join(', ')],
  ]
  return pares
    .filter(([, a, b]) => a !== b && b !== '')
    .map(([campo, valorDestino, valorDuplicado]) => ({ campo, valorDestino, valorDuplicado }))
}

export type FieldResolutionMap = Record<string, 'destino' | 'duplicado'>

/**
 * Fusiona un registro duplicado con su ficha destino, reconciliando campo
 * por campo según `resolutions` — a diferencia del original, que nunca
 * copiaba ningún dato del duplicado, solo anotaba "2 registros fusionados"
 * en el historial sin cambiar la ficha.
 */
export async function mergeFicha(pendienteId: string, resolutions: FieldResolutionMap): Promise<void> {
  const { role, displayName, pendientes, fichas, updateFicha, removePendiente } = useAppStore.getState()
  const duplicado = pendientes.find((p) => p.id === pendienteId)
  if (!duplicado?.duplicadoDe) return
  const destino = fichas.find((f) => f.id === duplicado.duplicadoDe)
  if (!destino) return

  const comparados = compararParaFusion(destino, duplicado)
  const cambios: string[] = []
  const autor = actorLabel(displayName, role)

  updateFicha(destino.id, (f) => {
    let siguiente = f
    for (const c of comparados) {
      if (resolutions[c.campo] === 'duplicado') {
        cambios.push(`${c.campo}: "${c.valorDestino}" → "${c.valorDuplicado}"`)
        siguiente = applyCampoWrite(siguiente, c.campo, c.valorDuplicado)
      }
    }
    return {
      ...siguiente,
      historial: [
        ...siguiente.historial,
        {
          autor,
          fecha: hoy(),
          texto: `Se fusionó el registro duplicado ${duplicado.id}.`,
          tipo: 'fusion',
          diff: cambios.length
            ? { campo: 'Campos actualizados', antes: '', ahora: cambios.join(' · ') }
            : undefined,
        },
      ],
    }
  })

  removePendiente(pendienteId)
}

/**
 * Aplica una edición sugerida — generaliza el `aplicarEdicion` original
 * (que solo escribía Aforo/Horario/Necesidades) a los 11 tipos de campo
 * que ofrece `SuggestEditModal`, vía `CAMPO_WRITERS`.
 */
export async function applyEdicion(id: string): Promise<void> {
  const { role, displayName, ediciones, updateFicha, removeEdicion } = useAppStore.getState()
  const edicion = ediciones.find((e) => e.id === id)
  if (!edicion) return
  const autor = actorLabel(displayName, role)

  updateFicha(edicion.fichaId, (f) =>
    applyCampoWrite(
      {
        ...f,
        historial: [
          ...f.historial,
          {
            autor,
            fecha: hoy(),
            texto: `Se aplicó una edición sugerida por ${edicion.quien}.`,
            tipo: 'edicion',
            diff: { campo: edicion.campo, antes: edicion.antes, ahora: edicion.ahora },
          },
        ],
      },
      edicion.campo,
      edicion.ahora,
    ),
  )
  removeEdicion(id)
}

/** Marca un reporte como resuelto, con la nota de resolución del moderador. */
export async function resolveReporte(id: string, notaResolucion: string): Promise<void> {
  const { updateReporte } = useAppStore.getState()
  updateReporte(id, { estado: 'resuelto', notaResolucion })
}
