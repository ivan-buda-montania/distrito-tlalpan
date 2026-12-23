import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Map as MapIcon } from 'lucide-react'
import { useAppStore } from '@/store'
import { CLASES } from '@/data/clases'
import { COMUNIDADES } from '@/data/seed/comunidades'
import type { ComunidadId } from '@/types/taxonomy'

export function HomeView() {
  const fichas = useAppStore((s) => s.fichas)
  const clearFilters = useAppStore((s) => s.clearFilters)
  const closeFicha = useAppStore((s) => s.closeFicha)

  // Volver al inicio es empezar de nuevo: sin filtros ni ficha abierta.
  useEffect(() => {
    clearFilters()
    closeFicha()
  }, [clearFilters, closeFicha])

  const lugares = useMemo(() => {
    const conteo = new Map<ComunidadId, number>()
    for (const c of CLASES) for (const id of c.comunidades) conteo.set(id, (conteo.get(id) ?? 0) + c.total)
    // Los del DENUE ya están en los totales; faltan los registrados en la app.
    for (const f of fichas) if (!f.denue) for (const c of f.comunidades) conteo.set(c, (conteo.get(c) ?? 0) + 1)
    return conteo
  }, [fichas])

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="mx-auto max-w-310 px-4 pb-12 pt-7 sm:px-6 sm:pt-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 sm:mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-balance sm:text-[42px] sm:leading-tight">
              ¿Qué te gusta hacer?
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Elige una foto y mira en el mapa dónde hacerlo.
            </p>
          </div>
          <Link
            to="/mapa"
            className="flex h-13 items-center gap-2.5 rounded-full bg-primary px-6 text-lg font-semibold text-primary-foreground transition-colors hover:bg-brand-azul-700"
          >
            <MapIcon className="size-5.5" />
            Ver todo el mapa
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-4 min-[430px]:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {COMUNIDADES.map((c) => {
            const n = lugares.get(c.id) ?? 0
            return (
              <li key={c.id}>
                <Link
                  to={`/mapa?actividad=${c.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <img
                    src={c.imagen}
                    alt=""
                    width={400}
                    height={260}
                    className="aspect-[400/260] w-full object-cover"
                  />
                  <span className="flex flex-1 flex-col p-4">
                    <strong className="text-xl font-bold leading-snug tracking-tight">{c.nombreFacil}</strong>
                    <span className="mb-4 mt-0.5 text-base text-muted-foreground">{c.frase}</span>
                    <span
                      className="mt-auto flex h-11 items-center justify-between rounded-full px-4.5 text-base font-semibold text-white"
                      style={{ backgroundColor: c.color }}
                    >
                      Ver {n.toLocaleString('es-MX')} {n === 1 ? 'lugar' : 'lugares'}
                      <ArrowRight className="size-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>

        <details className="mt-8 text-sm text-muted-foreground">
          <summary className="w-fit cursor-pointer py-2 font-semibold">Créditos de las fotos</summary>
          <ul className="mt-1 space-y-1.5">
            {COMUNIDADES.map(({ id, nombreFacil, credito }) => (
              <li key={id}>
                {nombreFacil}:{' '}
                <a href={credito.fuente} target="_blank" rel="noreferrer" className="underline">
                  {credito.titulo}
                </a>
                , {credito.autor},{' '}
                <a href={credito.licenciaUrl} target="_blank" rel="noreferrer" className="underline">
                  {credito.licencia}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2">Las fotos se recortaron y redujeron. Cada versión conserva la licencia de su original.</p>
        </details>
      </div>
    </main>
  )
}
