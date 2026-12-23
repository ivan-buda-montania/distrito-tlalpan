import type { Ficha, Municipio } from '@/types/ficha'

export const TLALPAN: Municipio = { clave: '09012', nombre: 'Tlalpan', entidad: 'Ciudad de México' }

/** "Tlalpan Centro, Tlalpan, Ciudad de México" */
export function ubicacionDeFicha(ficha: Pick<Ficha, 'municipio' | 'colonia'>): string {
  const { nombre, entidad } = ficha.municipio
  return [ficha.colonia, nombre, entidad].filter(Boolean).join(', ')
}

/** En la Ciudad de México se llaman alcaldías; en el resto del país, municipios. */
export function tipoDeMunicipio(entidadId: string): { uno: string; articulo: string } {
  return entidadId === '09'
    ? { uno: 'alcaldía', articulo: 'una alcaldía' }
    : { uno: 'municipio', articulo: 'un municipio' }
}
