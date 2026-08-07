import { CATEGORIAS } from '@/data/seed/categorias'

export function Legend() {
  return (
    <div className="rounded-xl border border-white/10 bg-brand-basalto/85 px-3.5 py-2.75 text-white shadow-lg backdrop-blur-md">
      <h5 className="font-mono-label mb-2 text-[9.5px] uppercase text-white/55">Categorías</h5>
      <div className="space-y-1">
        {CATEGORIAS.map((c) => (
          <div key={c.id} className="flex items-center gap-1.75 text-[11.5px] text-white/90">
            <span
              className="size-2.25 shrink-0 rounded-full ring-2 ring-white/85"
              style={{ backgroundColor: c.color }}
            />
            {c.nombre}
          </div>
        ))}
      </div>
    </div>
  )
}
