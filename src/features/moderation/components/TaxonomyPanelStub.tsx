import { Settings } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { COMUNIDADES } from '@/data/seed/comunidades'

// TODO: gestión real de taxonomía (aprobar/renombrar/fusionar comunidades
// temáticas propuestas por la comunidad). Solo lectura por ahora —
// stub deliberado, igual que en el prototipo original.
export function TaxonomyPanelStub() {
  return (
    <Card className="rounded-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-1.75 text-[13.5px]">
          <Settings className="size-3.75 text-primary" /> Taxonomía
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-1.5">
          {COMUNIDADES.map((c) => (
            <Badge key={c.id} variant="secondary">
              {c.nombre}
            </Badge>
          ))}
          <Badge variant="outline" className="border-dashed">
            Fanzine / autoedición · propuesto por 3 usuarios
          </Badge>
        </div>
        <Button variant="outline" size="sm" className="mt-3.5" disabled>
          Gestionar taxonomía (próximamente)
        </Button>
      </CardContent>
    </Card>
  )
}
