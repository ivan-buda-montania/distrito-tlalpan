import { useNavigate } from 'react-router-dom'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/store'
import { resolveFichaLocation } from '@/lib/permissions'
import { CATEGORIA_BY_ID, FORMALIDAD_BY_ID } from '@/data/seed/categorias'
import { useVisibleFichas } from '@/hooks/useVisibleFichas'
import { ubicacionDeFicha } from '@/lib/municipio'
import { Inbox } from 'lucide-react'

const MAX_FILAS = 200

export function FichaTable() {
  const navigate = useNavigate()
  const role = useAppStore((s) => s.role)
  const openFicha = useAppStore((s) => s.openFicha)
  const flyTo = useAppStore((s) => s.flyTo)
  const fichas = useVisibleFichas()

  function irAFicha(id: string) {
    const ficha = fichas.find((f) => f.id === id)
    if (!ficha) return
    const loc = resolveFichaLocation(ficha, role)
    openFicha(id)
    flyTo(loc.lon, loc.lat, 13)
    navigate('/mapa')
  }

  if (fichas.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2.5 py-16 text-center">
        <Inbox className="size-8 text-muted-foreground/50" />
        <p className="text-[14px] font-semibold">Ningún registro coincide</p>
        <p className="max-w-70 text-[12.5px] text-muted-foreground">
          Ajusta los filtros activos o la búsqueda para ver más resultados.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Actor</TableHead>
            <TableHead>Categoría</TableHead>
            <TableHead>Formalidad</TableHead>
            <TableHead>Ubicación</TableHead>
            <TableHead>Estado</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fichas.slice(0, MAX_FILAS).map((f) => {
            const categoria = CATEGORIA_BY_ID[f.categoria]
            const Icon = categoria.icon
            return (
              <TableRow key={f.id} className="cursor-pointer" onClick={() => irAFicha(f.id)}>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="grid size-7 shrink-0 place-items-center rounded-lg text-white"
                      style={{ backgroundColor: categoria.color }}
                    >
                      <Icon className="size-3.5" />
                    </span>
                    <div className="min-w-0">
                      <b className="block truncate text-[13px] font-semibold">{f.nombre}</b>
                      <small className="font-mono-label text-[11px] text-muted-foreground">{f.id}</small>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-[12.8px]">{categoria.nombre}</TableCell>
                <TableCell className="text-[12.8px]">{f.formalidad ? FORMALIDAD_BY_ID[f.formalidad].nombre : '—'}</TableCell>
                <TableCell className="text-[12.8px]">{ubicacionDeFicha(f)}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      f.estado === 'pendiente'
                        ? 'border-brand-cempa/40 bg-brand-cempa/15 text-brand-alerta'
                        : 'border-brand-ok/25 bg-brand-ok/12 text-brand-ok'
                    }
                  >
                    {f.estado === 'pendiente' ? 'En revisión' : 'Publicada'}
                  </Badge>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
      {fichas.length > MAX_FILAS && (
        <p className="border-t border-border px-4 py-3 text-[12.8px] text-muted-foreground">
          Se muestran {MAX_FILAS} de {fichas.length.toLocaleString('es-MX')}. Usa el buscador para encontrar los demás.
        </p>
      )}
    </div>
  )
}
