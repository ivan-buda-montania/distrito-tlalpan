import { useCallback, useEffect, useState } from 'react'
import { CLASE_BY_CODIGO } from '@/data/clases'
import { ENTIDAD_BY_ID, ENTIDADES } from '@/data/entidades'
import { useAppStore } from '@/store'
import type { Ficha } from '@/types/ficha'

/**
 * Lugares del DENUE (INEGI). Vienen en un archivo por entidad que se baja al
 * abrirla y se suma a `fichas` en el store. Los genera scripts/importar-denue.py.
 */
type Fila = [
  id: number,
  nombre: string,
  clase: string,
  municipio: string,
  lon: number,
  lat: number,
  colonia: string,
  direccion?: string,
  cp?: string,
  localidad?: string,
  razonSocial?: string,
  personal?: string,
  alta?: string,
  telefono?: string,
  correo?: string,
  web?: string,
]

interface ArchivoEntidad {
  municipios: Record<string, string>
  lugares: Fila[]
}

/** {clave de municipio: {clase: cuántos}} */
export type ConteosDenue = Record<string, Record<string, number>>

const TODAS = ENTIDADES.map((e) => e.id)

export function filaAFicha(f: Fila, municipios: Record<string, string>): Ficha {
  const [id, nombre, codigo, clave, lon, lat, colonia, direccion, cp, localidad, razonSocial, personal, alta] = f
  const clase = CLASE_BY_CODIGO.get(codigo)
  if (!clase) throw new Error(`Clase del DENUE sin asignar en src/data/clases.ts: ${codigo}`)
  return {
    id: `DENUE-${id}`,
    nombre,
    categoria: clase.categoria,
    comunidades: clase.comunidades,
    lon,
    lat,
    colonia,
    municipio: { clave, nombre: municipios[clave], entidad: ENTIDAD_BY_ID.get(clave.slice(0, 2))?.nombre ?? '' },
    disciplinas: [],
    obra: '',
    descripcion: '',
    contacto: { telefono: f[13] || undefined, correo: f[14] || undefined, web: f[15] || undefined, visibilidad: 'publico' },
    especificos: {},
    necesidades: [],
    vinculos: [],
    historial: [],
    estado: 'publicado',
    denue: { clase: codigo, actividad: clase.nombre, direccion, cp, localidad, razonSocial, personal, alta },
  }
}

async function pedir<T>(url: string): Promise<T> {
  const r = await fetch(url)
  if (!r.ok) throw new Error(`${url}: ${r.status}`)
  return (await r.json()) as T
}

const enCurso = new Map<string, Promise<Ficha[]>>()

function pedirEntidad(id: string): Promise<Ficha[]> {
  let promesa = enCurso.get(id)
  if (!promesa) {
    promesa = pedir<ArchivoEntidad>(`/datos/lugares/${id}.json`)
      .then((a) => a.lugares.map((f) => filaAFicha(f, a.municipios)))
      .finally(() => enCurso.delete(id))
    enCurso.set(id, promesa)
  }
  return promesa
}

/**
 * Baja las entidades que falten y las suma juntas, para redibujar una sola vez.
 * Si alguna falla se conservan las demás y se puede volver a intentar.
 */
export async function cargarEntidades(ids: string[]): Promise<void> {
  const { entidadesCargadas, agregarEntidades } = useAppStore.getState()
  const faltan = ids.filter((id) => !entidadesCargadas.has(id))
  const resultados = await Promise.allSettled(faltan.map(pedirEntidad))
  const nuevas = new Map<string, Ficha[]>()
  resultados.forEach((r, i) => r.status === 'fulfilled' && nuevas.set(faltan[i], r.value))
  agregarEntidades(nuevas)
  const fallo = resultados.find((r) => r.status === 'rejected')
  if (fallo) throw fallo.reason
}

/**
 * Asegura que estén cargados los lugares de una entidad, o de todo el país con
 * `'todas'` (unos 3 MB comprimidos: solo para buscar por nombre o exportar).
 */
export function useLugares(cuales: string | 'todas' | null) {
  const cargadas = useAppStore((s) => s.entidadesCargadas)
  const [error, setError] = useState(false)
  const [intento, setIntento] = useState(0)
  const listo = cuales === null || (cuales === 'todas' ? cargadas.size === TODAS.length : cargadas.has(cuales))

  useEffect(() => {
    if (!cuales) return
    let vigente = true
    setError(false)
    cargarEntidades(cuales === 'todas' ? TODAS : [cuales]).catch(() => vigente && setError(true))
    return () => {
      vigente = false
    }
  }, [cuales, intento])

  return { listo, error: error && !listo, reintentar: useCallback(() => setIntento((n) => n + 1), []) }
}

let conteosPromesa: Promise<ConteosDenue> | null = null

/** Conteos por municipio y clase, para pintar el país sin bajar los lugares. */
export function useConteosDenue() {
  const [conteos, setConteos] = useState<ConteosDenue | null>(null)
  const [error, setError] = useState(false)
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let vigente = true
    setError(false)
    conteosPromesa ??= pedir<ConteosDenue>('/datos/conteos.json')
    conteosPromesa.then(
      (c) => vigente && setConteos(c),
      () => {
        conteosPromesa = null
        if (vigente) setError(true)
      },
    )
    return () => {
      vigente = false
    }
  }, [intento])

  return { conteos, error, reintentar: useCallback(() => setIntento((n) => n + 1), []) }
}
