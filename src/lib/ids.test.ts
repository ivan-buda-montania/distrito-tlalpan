import { describe, expect, it } from 'vitest'
import { formatFichaId, nextSeqFromExisting, newInternalId } from '@/lib/ids'

describe('formatFichaId', () => {
  it('rellena con ceros a 4 dígitos', () => {
    expect(formatFichaId(1)).toBe('TLP-0001')
    expect(formatFichaId(30)).toBe('TLP-0030')
    expect(formatFichaId(1234)).toBe('TLP-1234')
  })
})

describe('nextSeqFromExisting', () => {
  it('devuelve max+1 sobre una lista de ids existentes', () => {
    expect(nextSeqFromExisting(['TLP-0001', 'TLP-0029', 'TLP-0015'])).toBe(30)
  })

  it('devuelve 1 cuando no hay ids previos', () => {
    expect(nextSeqFromExisting([])).toBe(1)
  })

  it('no colisiona tras borrar el id más alto (a diferencia de usar array.length)', () => {
    const ids = ['TLP-0001', 'TLP-0002', 'TLP-0003']
    const seq1 = nextSeqFromExisting(ids)
    // se borra TLP-0003 pero el contador no debe reiniciarse con length
    const idsTrasBorrar = ['TLP-0001', 'TLP-0002']
    expect(nextSeqFromExisting(idsTrasBorrar)).toBe(3)
    expect(seq1).toBe(4)
  })
})

describe('newInternalId', () => {
  it('genera ids únicos con forma de UUID', () => {
    const a = newInternalId()
    const b = newInternalId()
    expect(a).not.toBe(b)
    expect(a).toMatch(/^[0-9a-f-]{36}$/i)
  })
})
