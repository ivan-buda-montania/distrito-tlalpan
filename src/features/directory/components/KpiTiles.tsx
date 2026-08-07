import { useMemo } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { useAppStore } from '@/store'

interface Tile {
  label: string
  value: string
}

export function KpiTiles() {
  const fichas = useAppStore((s) => s.fichas)
  const pendientes = useAppStore((s) => s.pendientes)

  const tiles = useMemo<Tile[]>(() => {
    const colonias = new Set(fichas.map((f) => f.colonia))
    const noFormales = fichas.filter((f) => f.formalidad !== 'formal').length
    const pctNoFormal = fichas.length ? Math.round((noFormales / fichas.length) * 100) : 0

    return [
      { label: 'Fichas publicadas', value: String(fichas.length) },
      { label: 'Pendientes de revisión', value: String(pendientes.length) },
      { label: 'Colonias representadas', value: String(colonias.size) },
      { label: 'Prácticas no formales', value: `${pctNoFormal}%` },
    ]
  }, [fichas, pendientes])

  return (
    <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
      {tiles.map((t) => (
        <Card key={t.label} className="relative overflow-hidden rounded-2xl py-4">
          <span className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-primary to-brand-tezontle" />
          <CardContent className="px-4.5">
            <b className="font-mono-label block text-[27px] font-semibold leading-none tracking-tight">
              {t.value}
            </b>
            <span className="mt-1.5 block text-[12px] text-muted-foreground">{t.label}</span>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
