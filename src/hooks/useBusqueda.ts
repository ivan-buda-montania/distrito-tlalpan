import { useCallback, useEffect, useRef, useState } from 'react'
import { useAppStore } from '@/store'

const ESPERA_MS = 250

/**
 * Texto del buscador. Lo escrito se ve al instante, pero se busca al hacer una
 * pausa: filtrar decenas de miles de lugares en cada tecla traba la escritura.
 */
export function useBusqueda(): [texto: string, escribir: (texto: string) => void] {
  const query = useAppStore((s) => s.query)
  const setQuery = useAppStore((s) => s.setQuery)
  const [texto, setTexto] = useState(query)
  const enviado = useRef(query)
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined)

  // Cambió desde fuera ("Borrar filtros"): eso manda sobre lo que se escribía.
  useEffect(() => {
    if (query === enviado.current) return
    clearTimeout(espera.current)
    enviado.current = query
    setTexto(query)
  }, [query])

  useEffect(() => () => clearTimeout(espera.current), [])

  const escribir = useCallback(
    (nuevo: string) => {
      setTexto(nuevo)
      clearTimeout(espera.current)
      const enviar = () => {
        enviado.current = nuevo
        setQuery(nuevo)
      }
      if (nuevo) espera.current = setTimeout(enviar, ESPERA_MS)
      else enviar()
    },
    [setQuery],
  )

  return [texto, escribir]
}
