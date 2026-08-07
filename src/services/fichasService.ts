import { useAppStore } from '@/store'
import { formatFichaId } from '@/lib/ids'
import { actorLabel } from '@/services/moderationService'
import type { FichaDraft, Pendiente } from '@/types/ficha'

function hoy(): string {
  return new Date().toISOString().slice(0, 10)
}

/**
 * Envía un borrador nuevo — siempre entra a `pendientes`, sin importar el
 * rol de quien lo envía; requiere aprobación explícita de un moderador
 * (Fase 9), igual que en el prototipo original.
 */
export async function submitFicha(draft: FichaDraft): Promise<Pendiente> {
  const { role, displayName, takeNextFichaSeq, addPendingFicha } = useAppStore.getState()
  const id = formatFichaId(takeNextFichaSeq())

  const pendiente: Pendiente = {
    ...draft,
    id,
    estado: 'pendiente',
    motivo: 'Registro nuevo · sin verificar',
    historial: [
      {
        autor: actorLabel(displayName, role),
        fecha: hoy(),
        texto: 'Autorregistro enviado.',
        tipo: 'alta',
      },
    ],
  }

  addPendingFicha(pendiente)
  return pendiente
}
