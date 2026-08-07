import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAppStore } from '@/store'

/**
 * Sincroniza `mapSlice.selectedFichaId` con `?ficha=<id>` en la URL — da
 * enlaces compartibles y navegación atrás/adelante, algo que el prototipo
 * original (SPA de un solo archivo) no tenía.
 */
export function useFichaUrlSync() {
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedFichaId = useAppStore((s) => s.selectedFichaId)
  const openFicha = useAppStore((s) => s.openFicha)
  const didInit = useRef(false)

  useEffect(() => {
    if (didInit.current) return
    didInit.current = true
    const id = searchParams.get('ficha')
    if (id) openFicha(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!didInit.current) return
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (selectedFichaId) next.set('ficha', selectedFichaId)
        else next.delete('ficha')
        return next
      },
      { replace: true },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedFichaId])
}
