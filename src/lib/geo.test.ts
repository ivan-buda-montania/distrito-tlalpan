/// <reference types="node" />
import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { zonaEnPunto, type ZonasGeoJSON } from '@/lib/geo'
import { ENTIDADES } from '@/data/entidades'
import { FICHAS } from '@/test/fixtures/fichas.seed'

const leer = (ruta: string) => JSON.parse(readFileSync(`public/geo/${ruta}`, 'utf8')) as ZonasGeoJSON

describe('límites de México', () => {
  it('trae las 32 entidades, iguales en el índice y en el mapa', () => {
    expect(ENTIDADES).toHaveLength(32)
    expect(leer('entidades.json').features.map((f) => f.properties)).toEqual(ENTIDADES)
  })

  it('cada entidad tiene sus municipios, con clave única y etiqueta dentro de su límite', () => {
    const archivos = readdirSync('public/geo/municipios').sort()
    expect(archivos).toEqual(ENTIDADES.map((e) => `${e.id}.json`))
    const claves = new Set<string>()
    for (const archivo of archivos) {
      const zonas = leer(`municipios/${archivo}`)
      for (const { properties: m } of zonas.features) {
        expect(m.id.slice(0, 2)).toBe(archivo.slice(0, 2))
        expect(zonaEnPunto(zonas, ...m.etiqueta)?.id).toBe(m.id)
        claves.add(m.id)
      }
    }
    expect(claves.size).toBeGreaterThan(2400)
  })

  it('las fichas de prueba caen en Tlalpan (dos aproximadas, justo del otro lado del límite)', () => {
    const cdmx = leer('municipios/09.json')
    const fuera = FICHAS.filter((f) => zonaEnPunto(cdmx, f.lon, f.lat)?.id !== '09012')
    expect(fuera.map((f) => f.id)).toEqual(['TLP-0002', 'TLP-0011'])
  })
})
