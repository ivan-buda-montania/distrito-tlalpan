import { describe, expect, it } from 'vitest'
import { toCSV, toGeoJSON } from '@/services/exportService'
import { FICHAS } from '@/test/fixtures/fichas.seed'

// TLP-0017 está marcada como `aprox: true` en los datos semilla.
const fichaAprox = FICHAS.find((f) => f.id === 'TLP-0017')!
const fichaExacta = FICHAS.find((f) => f.id === 'TLP-0001')!

describe('toGeoJSON', () => {
  it('difumina la coordenada de una ficha aprox para un visitante (el bug original nunca lo hacía)', () => {
    const geojson = toGeoJSON([fichaAprox], 'visitante')
    const [lon, lat] = geojson.features[0].geometry.coordinates
    expect(lon).not.toBeCloseTo(fichaAprox.lon, 4)
    expect(lat).not.toBeCloseTo(fichaAprox.lat, 4)
  })

  it('exporta la coordenada exacta para roles que pueden ver "registrados"', () => {
    const geojson = toGeoJSON([fichaAprox], 'moderador')
    const [lon, lat] = geojson.features[0].geometry.coordinates
    expect(lon).toBeCloseTo(fichaAprox.lon, 4)
    expect(lat).toBeCloseTo(fichaAprox.lat, 4)
  })

  it('no difumina fichas sin aprox, para cualquier rol', () => {
    const geojson = toGeoJSON([fichaExacta], 'visitante')
    const [lon, lat] = geojson.features[0].geometry.coordinates
    expect(lon).toBeCloseTo(fichaExacta.lon, 4)
    expect(lat).toBeCloseTo(fichaExacta.lat, 4)
  })

  it('solo incluye contacto_publico cuando la visibilidad del contacto es pública', () => {
    const geojson = toGeoJSON([fichaExacta], 'visitante')
    expect(geojson.features[0].properties.contacto_publico).toBe(fichaExacta.contacto.correo)

    // TLP-0005 tiene contacto con visibilidad 'registrados'.
    const fichaPrivada = FICHAS.find((f) => f.id === 'TLP-0005')!
    const geojsonPrivado = toGeoJSON([fichaPrivada], 'visitante')
    expect(geojsonPrivado.features[0].properties.contacto_publico).toBeNull()
  })
})

describe('toCSV', () => {
  it('difumina la coordenada de una ficha aprox en las columnas lat/lon', () => {
    const csv = toCSV([fichaAprox], 'visitante')
    const fila = csv.split('\n')[1]
    const lat = Number(fila.split(',').at(-6)?.replace(/"/g, ''))
    expect(lat).not.toBeCloseTo(fichaAprox.lat, 4)
  })
})
