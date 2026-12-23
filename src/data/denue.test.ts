/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CLASES, DENUE_TOTAL } from '@/data/clases'
import totales from '@/data/denue-totales.json'
import { ENTIDADES } from '@/data/entidades'
import { contarPorZona } from '@/lib/contarPorZona'
import type { ZonasGeoJSON } from '@/lib/geo'
import { filaAFicha, type ConteosDenue } from '@/services/lugaresService'
import type { Ficha } from '@/types/ficha'

const leer = (ruta: string) => JSON.parse(readFileSync(`public/${ruta}`, 'utf8'))
const conteos: ConteosDenue = leer('datos/conteos.json')
const porEntidad = new Map<string, Ficha[]>(
  ENTIDADES.map(({ id }) => {
    const a = leer(`datos/lugares/${id}.json`)
    return [id, a.lugares.map((f: Parameters<typeof filaAFicha>[0]) => filaAFicha(f, a.municipios))]
  }),
)
const todas = [...porEntidad.values()].flat()
const filtros = (extra = {}) => ({
  query: '',
  activeCategories: new Set<never>(),
  activeCommunities: new Set<never>(),
  activeFormalities: new Set<never>(),
  ...extra,
})

describe('lugares del DENUE', () => {
  it('están los 56,605, sin repetir y con todas sus clases asignadas', () => {
    expect(todas).toHaveLength(56605)
    expect(new Set(todas.map((f) => f.id)).size).toBe(56605)
    expect(DENUE_TOTAL).toBe(56605)
    expect(CLASES.map((c) => c.codigo).sort()).toEqual(Object.keys(totales).sort())
  })

  it('cada lugar está en un municipio que existe en el mapa', () => {
    for (const [id, fichas] of porEntidad) {
      const zonas: ZonasGeoJSON = leer(`geo/municipios/${id}.json`)
      const claves = new Set(zonas.features.map((z) => z.properties.id))
      expect(fichas.filter((f) => !claves.has(f.municipio.clave))).toEqual([])
    }
  })

  it.each([
    ['sin filtros', filtros()],
    ['por actividad', filtros({ activeCommunities: new Set(['escenicas']) })],
    ['por tipo', filtros({ activeCategories: new Set(['espacio']) })],
  ])('la tabla cuenta igual que los lugares cargados: %s', (_, f) => {
    const { activeCategories: cat, activeCommunities: com } = f as ReturnType<typeof filtros>
    const visibles = todas.filter(
      (x) =>
        (!cat.size || cat.has(x.categoria as never)) &&
        (!com.size || x.comunidades.some((c) => com.has(c as never))),
    )
    const conTabla = contarPorZona([], conteos, new Set(), f)
    const conLugares = contarPorZona(visibles, conteos, new Set(porEntidad.keys()), f)
    expect([...conTabla].sort()).toEqual([...conLugares].sort())
  })
})
