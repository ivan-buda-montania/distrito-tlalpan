import { useMemo } from 'react'
import { Layers } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { useAppStore } from '@/store'
import { canSeePendingLayer } from '@/lib/permissions'
import { CATEGORIAS, FORMALIDADES } from '@/data/seed/categorias'
import { COMUNIDADES } from '@/data/seed/comunidades'

export function FilterSidebarContent() {
  const fichas = useAppStore((s) => s.fichas)
  const pendientes = useAppStore((s) => s.pendientes)
  const role = useAppStore((s) => s.role)

  const activeCategories = useAppStore((s) => s.activeCategories)
  const activeCommunities = useAppStore((s) => s.activeCommunities)
  const activeFormalities = useAppStore((s) => s.activeFormalities)
  const showPendingLayer = useAppStore((s) => s.showPendingLayer)
  const toggleCategory = useAppStore((s) => s.toggleCategory)
  const toggleCommunity = useAppStore((s) => s.toggleCommunity)
  const toggleFormality = useAppStore((s) => s.toggleFormality)
  const togglePendingLayer = useAppStore((s) => s.togglePendingLayer)

  const countByCategory = useMemo(() => {
    const counts = new Map<string, number>()
    for (const f of fichas) counts.set(f.categoria, (counts.get(f.categoria) ?? 0) + 1)
    return counts
  }, [fichas])

  return (
    <Accordion
      type="multiple"
      defaultValue={['categorias', 'comunidades', 'formalidad', 'capas']}
      className="px-1"
    >
      <AccordionItem value="categorias">
        <AccordionTrigger className="font-mono-label px-3 text-[10.5px] uppercase tracking-wider text-muted-foreground">
          Categorías
        </AccordionTrigger>
        <AccordionContent className="space-y-0.5 px-2">
          {CATEGORIAS.map((c) => (
            <label
              key={c.id}
              className="flex cursor-pointer items-center gap-2.25 rounded-lg px-2 py-1.5 text-[12.8px] hover:bg-accent"
            >
              <Checkbox
                checked={activeCategories.has(c.id)}
                onCheckedChange={() => toggleCategory(c.id)}
              />
              <span
                className="size-2.25 shrink-0 rounded-full ring-2 ring-background"
                style={{ backgroundColor: c.color }}
              />
              <span className="flex-1 leading-tight">{c.nombre}</span>
              <span className="font-mono-label text-[10.5px] text-muted-foreground">
                {countByCategory.get(c.id) ?? 0}
              </span>
            </label>
          ))}
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="comunidades">
        <AccordionTrigger className="font-mono-label px-3 text-[10.5px] uppercase tracking-wider text-muted-foreground">
          Comunidades temáticas
        </AccordionTrigger>
        <AccordionContent className="space-y-0.5 px-2">
          {COMUNIDADES.map((c) => (
            <label
              key={c.id}
              className="flex cursor-pointer items-center gap-2.25 rounded-lg px-2 py-1.5 text-[12.8px] hover:bg-accent"
            >
              <Checkbox
                checked={activeCommunities.has(c.id)}
                onCheckedChange={() => toggleCommunity(c.id)}
              />
              <c.icon className="size-3.5 shrink-0 text-muted-foreground" />
              <span className="flex-1 leading-tight">{c.nombre}</span>
            </label>
          ))}
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="formalidad">
        <AccordionTrigger className="font-mono-label px-3 text-[10.5px] uppercase tracking-wider text-muted-foreground">
          Formalidad
        </AccordionTrigger>
        <AccordionContent className="space-y-0.5 px-2">
          {FORMALIDADES.map((f) => (
            <label
              key={f.id}
              className="flex cursor-pointer items-center gap-2.25 rounded-lg px-2 py-1.5 text-[12.8px] hover:bg-accent"
            >
              <Checkbox
                checked={activeFormalities.has(f.id)}
                onCheckedChange={() => toggleFormality(f.id)}
              />
              <span
                className="size-2.25 shrink-0 rounded-full ring-2 ring-background"
                style={{ backgroundColor: f.color }}
              />
              <span className="flex-1 leading-tight">{f.nombre}</span>
            </label>
          ))}
        </AccordionContent>
      </AccordionItem>

      {canSeePendingLayer(role) && (
        <AccordionItem value="capas">
          <AccordionTrigger className="font-mono-label px-3 text-[10.5px] uppercase tracking-wider text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Layers className="size-3.25" /> Revisión
            </span>
          </AccordionTrigger>
          <AccordionContent className="px-2">
            <label className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-[12.8px] hover:bg-accent">
              <Label className="flex-1 cursor-pointer font-normal">
                Mostrar pendientes
                <span className="font-mono-label ml-1.5 text-[10.5px] text-muted-foreground">
                  ({pendientes.length})
                </span>
              </Label>
              <Switch checked={showPendingLayer} onCheckedChange={togglePendingLayer} />
            </label>
          </AccordionContent>
        </AccordionItem>
      )}
    </Accordion>
  )
}
