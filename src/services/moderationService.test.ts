import { beforeAll, describe, expect, it } from 'vitest'
import { useAppStore } from '@/store'
import { submitEdicion, applyEdicion, rejectFicha, mergeFicha, resolveReporte } from '@/services/moderationService'
import { FICHAS } from '@/test/fixtures/fichas.seed'
import { PENDIENTES } from '@/test/fixtures/pendientes.seed'
import { EDICIONES } from '@/test/fixtures/ediciones.seed'
import { REPORTES } from '@/test/fixtures/reportes.seed'

beforeAll(() => {
  useAppStore.setState({ fichas: FICHAS, pendientes: PENDIENTES, ediciones: EDICIONES, reportes: REPORTES })
})

describe('rejectFicha', () => {
  it('mueve la ficha a `rechazadas` con un historial auditable en vez de descartarla en silencio', async () => {
    await rejectFicha('TLP-0029', 'No corresponde al distrito de Tlalpan.')

    const { pendientes, rechazadas } = useAppStore.getState()
    expect(pendientes.find((p) => p.id === 'TLP-0029')).toBeUndefined()

    const rechazada = rechazadas.find((r) => r.id === 'TLP-0029')
    expect(rechazada).toBeDefined()
    const ultimo = rechazada?.historial.at(-1)
    expect(ultimo?.tipo).toBe('rechazo')
    expect(ultimo?.texto).toContain('No corresponde al distrito de Tlalpan.')
  })
})

describe('applyEdicion', () => {
  it('escribe de vuelta campos más allá de Aforo/Horario/Necesidades (el bug original solo cubría esos 3)', async () => {
    const edicion = await submitEdicion({
      fichaId: 'TLP-0002',
      campo: 'Nombre',
      antes: 'Centro Cultural Ollin Yoliztli',
      ahora: 'Centro Cultural Ollin Yoliztli (renombrado)',
      nota: 'Cambio de identidad de marca.',
    })

    await applyEdicion(edicion.id)

    const { fichas, ediciones } = useAppStore.getState()
    const ficha = fichas.find((f) => f.id === 'TLP-0002')
    expect(ficha?.nombre).toBe('Centro Cultural Ollin Yoliztli (renombrado)')
    expect(ediciones.find((e) => e.id === edicion.id)).toBeUndefined()
  })
})

describe('mergeFicha', () => {
  it('reconcilia campo por campo según las resoluciones dadas, en vez de solo anotar la fusión', async () => {
    // TLP-0028 está marcada como posible duplicado de TLP-0001 en los datos semilla.
    await mergeFicha('TLP-0028', { Nombre: 'duplicado' })

    const { fichas, pendientes } = useAppStore.getState()
    expect(pendientes.find((p) => p.id === 'TLP-0028')).toBeUndefined()

    const destino = fichas.find((f) => f.id === 'TLP-0001')
    expect(destino?.nombre).toBe('Casa Frissac Tlalpan')
    // Los campos no resueltos hacia "duplicado" deben conservar el valor original.
    expect(destino?.descripcion).toContain('Casona porfiriana')
    expect(destino?.historial.at(-1)?.tipo).toBe('fusion')
  })
})

describe('resolveReporte', () => {
  it('marca el reporte como resuelto y guarda la nota del moderador', async () => {
    await resolveReporte('RP-042', 'Se actualizó el teléfono de contacto.')

    const reporte = useAppStore.getState().reportes.find((r) => r.id === 'RP-042')
    expect(reporte?.estado).toBe('resuelto')
    expect(reporte?.notaResolucion).toBe('Se actualizó el teléfono de contacto.')
  })
})
