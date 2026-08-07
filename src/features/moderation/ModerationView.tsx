import { ShieldCheck, Inbox as InboxIcon, PenLine, Flag, History } from 'lucide-react'
import { useAppStore } from '@/store'
import { ROLE_BY_ID } from '@/types/role'
import { PendingQueue } from '@/features/moderation/components/PendingQueue'
import { EditsQueue } from '@/features/moderation/components/EditsQueue'
import { ReportsQueue } from '@/features/moderation/components/ReportsQueue'
import { TaxonomyPanelStub } from '@/features/moderation/components/TaxonomyPanelStub'
import { canManageTaxonomy } from '@/lib/permissions'

function SeccionHeader({
  icon: Icon,
  titulo,
  cuenta,
}: {
  icon: React.ComponentType<{ className?: string }>
  titulo: string
  cuenta?: number
}) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <Icon className="size-4 text-primary" />
      <h2 className="text-[15px] font-bold">{titulo}</h2>
      {cuenta !== undefined && (
        <span className="font-mono-label rounded-full bg-muted px-2 py-0.5 text-[10.5px] text-muted-foreground">
          {cuenta}
        </span>
      )}
    </div>
  )
}

export function ModerationView() {
  const role = useAppStore((s) => s.role)
  const pendientes = useAppStore((s) => s.pendientes)
  const ediciones = useAppStore((s) => s.ediciones)
  const reportes = useAppStore((s) => s.reportes)
  const rechazadas = useAppStore((s) => s.rechazadas)

  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="mx-auto max-w-220 space-y-8 px-6 py-7 sm:px-7.5">
        <div>
          <h1 className="flex items-center gap-2 text-[25px] font-extrabold tracking-tight">
            <ShieldCheck className="size-6 text-primary" /> Moderación
          </h1>
          <p className="mt-1 text-[13.5px] text-muted-foreground">
            Viendo como <b className="text-foreground">{ROLE_BY_ID[role].nombre}</b>. Aprueba
            registros, resuelve ediciones sugeridas y reportes de la comunidad.
          </p>
        </div>

        <section>
          <SeccionHeader icon={InboxIcon} titulo="Registros nuevos por aprobar" cuenta={pendientes.length} />
          <PendingQueue />
        </section>

        <section>
          <SeccionHeader icon={PenLine} titulo="Ediciones sugeridas" cuenta={ediciones.length} />
          <EditsQueue />
        </section>

        <section>
          <SeccionHeader
            icon={Flag}
            titulo="Reportes de la comunidad"
            cuenta={reportes.filter((r) => r.estado === 'abierto').length}
          />
          <ReportsQueue />
        </section>

        {rechazadas.length > 0 && (
          <section>
            <SeccionHeader icon={History} titulo="Rechazados recientemente" cuenta={rechazadas.length} />
            <div className="space-y-2">
              {rechazadas
                .slice(-5)
                .reverse()
                .map((r) => {
                  const ultimo = r.historial[r.historial.length - 1]
                  return (
                    <div
                      key={r.id}
                      className="rounded-lg border border-border bg-muted/30 px-3.5 py-2.5 text-[12.5px]"
                    >
                      <b className="font-semibold">{r.nombre}</b>{' '}
                      <span className="font-mono-label text-muted-foreground">{r.id}</span>
                      <p className="mt-0.5 text-muted-foreground">{ultimo?.texto}</p>
                    </div>
                  )
                })}
            </div>
          </section>
        )}

        {canManageTaxonomy(role) && (
          <section>
            <SeccionHeader icon={ShieldCheck} titulo="Administración" />
            <TaxonomyPanelStub />
          </section>
        )}
      </div>
    </div>
  )
}
