import { useEffect, useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAppStore } from '@/store'
import type { Ficha } from '@/types/ficha'

/**
 * Sincroniza `mapSlice.selectedFichaId` con `?ficha=<id>` en ambos sentidos:
 * da enlaces compartibles y hace que "atrás" cierre el lugar abierto.
 */
export function useFichaUrlSync() {
  const [searchParams, setSearchParams] = useSearchParams()
  const urlId = searchParams.get('ficha')
  const selectedFichaId = useAppStore((s) => s.selectedFichaId)
  const openFicha = useAppStore((s) => s.openFicha)
  const closeFicha = useAppStore((s) => s.closeFicha)
  const urlPrevia = useRef<string | null>(null)
  const fichaPrevia = useRef('null|null')

  // URL → panel (enlace directo, atrás/adelante).
  useEffect(() => {
    if (urlId === urlPrevia.current) return
    urlPrevia.current = urlId
    if (urlId === useAppStore.getState().selectedFichaId) return
    if (urlId) openFicha(urlId)
    else closeFicha()
  }, [urlId, openFicha, closeFicha])

  // Un lugar abierto siempre se ve dentro de su municipio, aunque el enlace no
  // lo traiga. Es null mientras se baja la entidad del lugar.
  const fichas = useAppStore((s) => s.fichas)
  const pendientes = useAppStore((s) => s.pendientes)
  const zona = useMemo(() => {
    if (!selectedFichaId) return null
    const esta = (f: Ficha) => f.id === selectedFichaId
    return (fichas.find(esta) ?? pendientes.find(esta))?.municipio.clave ?? null
  }, [selectedFichaId, fichas, pendientes])

  // Panel → URL.
  useEffect(() => {
    const clave = `${selectedFichaId}|${zona}`
    if (clave === fichaPrevia.current) return
    fichaPrevia.current = clave

    const faltaZona = zona !== null && searchParams.get('zona') !== zona
    if (selectedFichaId === urlId && !faltaZona) return

    const next = new URLSearchParams(searchParams)
    if (selectedFichaId) next.set('ficha', selectedFichaId)
    else next.delete('ficha')
    if (zona) next.set('zona', zona)
    // Abrir un lugar es un paso nuevo; cerrarlo o completar el enlace, no.
    setSearchParams(next, { replace: !selectedFichaId || selectedFichaId === urlId })
  }, [selectedFichaId, zona, urlId, searchParams, setSearchParams])
}
