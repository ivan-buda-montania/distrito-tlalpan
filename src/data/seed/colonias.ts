export interface Colonia {
  nombre: string
  lon: number
  lat: number
  /** Pueblo/barrio principal (se rotula siempre en el mapa, incluso alejado). */
  principal: boolean
}

export const COLONIAS: Colonia[] = [
  { nombre: 'Tlalpan Centro', lon: -99.166, lat: 19.289, principal: true },
  { nombre: 'Villa Coapa', lon: -99.1274, lat: 19.2963, principal: false },
  { nombre: 'Isidro Fabela', lon: -99.184, lat: 19.3025, principal: false },
  { nombre: 'Barrio La Fama', lon: -99.178, lat: 19.2957, principal: false },
  { nombre: 'Barrio Niño Jesús', lon: -99.1704, lat: 19.2925, principal: false },
  { nombre: 'Fuentes Brotantes', lon: -99.189, lat: 19.286, principal: false },
  { nombre: 'Pedregal de San Nicolás', lon: -99.2069, lat: 19.2856, principal: false },
  { nombre: 'San Pedro Mártir', lon: -99.1856, lat: 19.2733, principal: true },
  { nombre: 'Chimalcoyotl', lon: -99.1912, lat: 19.2725, principal: false },
  { nombre: 'Bosques del Pedregal', lon: -99.2172, lat: 19.2726, principal: false },
  { nombre: 'San Andrés Totoltepec', lon: -99.1738, lat: 19.2585, principal: true },
  { nombre: 'San Miguel Xicalco', lon: -99.2135, lat: 19.2493, principal: true },
  { nombre: 'La Magdalena Petlacalco', lon: -99.22, lat: 19.2224, principal: true },
  { nombre: 'San Miguel Ajusco', lon: -99.2464, lat: 19.2265, principal: true },
  { nombre: 'Santo Tomás Ajusco', lon: -99.24, lat: 19.2117, principal: true },
  { nombre: 'San Miguel Topilejo', lon: -99.1666, lat: 19.1963, principal: true },
  { nombre: 'Parres el Guarda', lon: -99.1613, lat: 19.1113, principal: true },
]

export const COLONIA_BY_NAME: Record<string, Colonia> = Object.fromEntries(
  COLONIAS.map((c) => [c.nombre, c]),
)
