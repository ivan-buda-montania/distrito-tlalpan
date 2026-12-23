import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { useAppStore } from '@/store'
import { ubicacionDeFicha } from '@/lib/municipio'
import { useMediaQuery } from '@/shared/hooks/useMediaQuery'
import { CATEGORIA_BY_ID, FORMALIDAD_BY_ID } from '@/data/seed/categorias'
import { InfoTab } from '@/features/map/components/ficha-panel/InfoTab'
import { VinculosTab } from '@/features/map/components/ficha-panel/VinculosTab'
import { HistorialTab } from '@/features/map/components/ficha-panel/HistorialTab'
import { FooterActions } from '@/features/map/components/ficha-panel/FooterActions'
import type { PanelTab } from '@/features/map/store/mapSlice'

export function FichaPanel() {
  const selectedFichaId = useAppStore((s) => s.selectedFichaId)
  const closeFicha = useAppStore((s) => s.closeFicha)
  const panelTab = useAppStore((s) => s.panelTab)
  const setPanelTab = useAppStore((s) => s.setPanelTab)
  const fichas = useAppStore((s) => s.fichas)
  const pendientes = useAppStore((s) => s.pendientes)
  const esEscritorio = useMediaQuery('(min-width: 640px)')

  const ficha = selectedFichaId
    ? (fichas.find((f) => f.id === selectedFichaId) ??
      pendientes.find((f) => f.id === selectedFichaId) ??
      null)
    : null
  const categoria = ficha ? CATEGORIA_BY_ID[ficha.categoria] : null

  return (
    <Sheet open={!!ficha} onOpenChange={(open) => !open && closeFicha()}>
      <SheetContent
        side={esEscritorio ? 'right' : 'bottom'}
        className="gap-0 p-0 data-[side=right]:sm:max-w-98 max-sm:h-[88svh] max-sm:rounded-t-2xl"
      >
        {ficha && categoria && (
          <>
            <SheetTitle className="sr-only">{ficha.nombre}</SheetTitle>
            <div
              className="relative h-28 shrink-0"
              style={{ background: `linear-gradient(135deg, ${categoria.color}, ${categoria.color}CC)` }}
            >
              <span className="font-mono-label absolute left-3.5 top-3 rounded-full border border-white/25 bg-black/25 px-2 py-0.75 text-[9.5px] uppercase text-white/90">
                {ficha.id}
              </span>
              <categoria.icon className="absolute -bottom-3 -right-2 size-20 text-white/15" />
            </div>

            <div className="px-4.5 pt-3.5">
              <h2 className="text-[19px] font-bold leading-tight tracking-tight">{ficha.nombre}</h2>
              <p className="mt-0.75 text-[12.5px] text-muted-foreground">
                {categoria.nombreFacil} · {ubicacionDeFicha(ficha)}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.25">
                {ficha.formalidad && (
                  <Badge variant="secondary">{FORMALIDAD_BY_ID[ficha.formalidad].nombreFacil}</Badge>
                )}
                <Badge
                  variant="outline"
                  className={
                    ficha.estado === 'pendiente'
                      ? 'border-brand-cempa/40 bg-brand-cempa/15 text-brand-alerta'
                      : 'border-brand-ok/25 bg-brand-ok/12 text-brand-ok'
                  }
                >
                  {ficha.estado === 'pendiente' ? 'En revisión' : 'Publicada'}
                </Badge>
                {ficha.aprox && <Badge variant="outline">Ubicación aproximada</Badge>}
              </div>
            </div>

            <Tabs
              value={panelTab}
              onValueChange={(v) => setPanelTab(v as PanelTab)}
              className="mt-3 flex min-h-0 flex-1 flex-col"
            >
              <TabsList
                // Los lugares del DENUE llegan sin vínculos ni historial: no hay pestañas que mostrar.
                hidden={!!ficha.denue && !ficha.vinculos.length && !ficha.historial.length}
                className="[&[hidden]]:hidden mx-4.5 h-auto w-auto justify-start gap-1 rounded-none border-b border-border bg-transparent p-0">
                <TabsTrigger
                  value="ficha"
                  className="rounded-none border-b-2 border-transparent px-2.5 pb-2.5 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                >
                  Sobre el lugar
                </TabsTrigger>
                <TabsTrigger
                  value="vinculos"
                  className="rounded-none border-b-2 border-transparent px-2.5 pb-2.5 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                >
                  Amigos{ficha.vinculos.length > 0 && ` (${ficha.vinculos.length})`}
                </TabsTrigger>
                <TabsTrigger
                  value="historial"
                  className="rounded-none border-b-2 border-transparent px-2.5 pb-2.5 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                >
                  Cambios
                </TabsTrigger>
              </TabsList>
              <div className="mt-2 min-h-0 flex-1 overflow-y-auto px-4.5 pb-4">
                <TabsContent value="ficha">
                  <InfoTab ficha={ficha} />
                </TabsContent>
                <TabsContent value="vinculos">
                  <VinculosTab ficha={ficha} />
                </TabsContent>
                <TabsContent value="historial">
                  <HistorialTab ficha={ficha} />
                </TabsContent>
              </div>
            </Tabs>

            <div className="border-t border-border bg-background px-4.5 py-3">
              <FooterActions fichaId={ficha.id} />
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
