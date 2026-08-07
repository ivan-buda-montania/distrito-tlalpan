import { useEffect, useState } from 'react'
import { useAppStore } from '@/store'

/** Tema efectivo (resuelve 'system' contra prefers-color-scheme) — usado por cualquier mapa MapLibre para elegir el estilo claro/oscuro. */
export function useIsDarkTheme(): boolean {
  const theme = useAppStore((s) => s.theme)
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false,
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => setSystemDark(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return theme === 'dark' || (theme === 'system' && systemDark)
}
