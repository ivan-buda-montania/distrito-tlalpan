import { describe, expect, it } from 'vitest'
import { filtrarFichas, type Filtros } from '@/lib/filtrarFichas'
import { FICHAS } from '@/test/fixtures/fichas.seed'

const SIN_FILTROS: Filtros = {
  query: '',
  activeCategories: new Set(),
  activeCommunities: new Set(),
  activeFormalities: new Set(),
}

describe('filtrarFichas', () => {
  it('sin filtros muestra todo', () => {
    expect(filtrarFichas(FICHAS, SIN_FILTROS)).toHaveLength(FICHAS.length)
  })

  it('al elegir un tipo muestra solo ese tipo', () => {
    const r = filtrarFichas(FICHAS, { ...SIN_FILTROS, activeCategories: new Set(['academia']) })
    expect(r.length).toBeGreaterThan(0)
    expect(r.every((f) => f.categoria === 'academia')).toBe(true)
  })

  it('combina actividad y tipo', () => {
    const r = filtrarFichas(FICHAS, {
      ...SIN_FILTROS,
      activeCategories: new Set(['academia']),
      activeCommunities: new Set(['musica']),
    })
    expect(r.map((f) => f.id)).toEqual(['TLP-0011'])
  })

  it('busca sin importar acentos ni mayúsculas', () => {
    const r = filtrarFichas(FICHAS, { ...SIN_FILTROS, query: 'arqueologica' })
    expect(r.map((f) => f.id)).toContain('TLP-0003')
  })
})
