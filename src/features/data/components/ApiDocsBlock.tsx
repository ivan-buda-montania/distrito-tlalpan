import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const RUTAS: Array<{ metodo: string; ruta: string; descripcion: string }> = [
  { metodo: 'GET', ruta: '/v1/actores', descripcion: 'Lista paginada de actores publicados' },
  { metodo: 'GET', ruta: '/v1/actores/{id}', descripcion: 'Detalle de un actor por id' },
  { metodo: 'GET', ruta: '/v1/actores.geojson', descripcion: 'Colección GeoJSON completa' },
  { metodo: 'GET', ruta: '/v1/taxonomia', descripcion: 'Categorías, comunidades y formalidades' },
  { metodo: 'GET', ruta: '/v1/cambios?desde=', descripcion: 'Altas y ediciones desde una fecha' },
]

export function ApiDocsBlock() {
  return (
    <Card className="rounded-xl">
      <CardHeader>
        <CardTitle className="text-[14.5px]">API de solo lectura (mock)</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {RUTAS.map((r) => (
          <div
            key={r.ruta}
            className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5"
          >
            <span className="font-mono-label shrink-0 rounded bg-brand-ok/12 px-1.75 py-0.5 text-[10px] font-semibold text-brand-ok">
              {r.metodo}
            </span>
            <code className="font-mono-label flex-1 text-[12.2px]">{r.ruta}</code>
            <small className="hidden text-[11.5px] text-muted-foreground sm:block">
              {r.descripcion}
            </small>
          </div>
        ))}
        <p className="pt-1 text-[12px] text-muted-foreground">
          En producción esta API sería un servicio real con autenticación por token para las
          rutas de escritura y límites de tasa por cliente.
        </p>
      </CardContent>
    </Card>
  )
}
