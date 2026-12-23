import { Link, NavLink, useLocation } from 'react-router-dom'
import { Compass, Search, Plus, ChevronDown } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/store'
import { useBusqueda } from '@/hooks/useBusqueda'
import { NAV_ITEMS, RUTAS_INTERNAS } from '@/shared/nav'
import { ROLE_BY_ID } from '@/types/role'

export function TopNav() {
  const role = useAppStore((s) => s.role)
  const openModal = useAppStore((s) => s.openModal)
  const [busqueda, setBusqueda] = useBusqueda()
  const { pathname } = useLocation()

  const esInterna = RUTAS_INTERNAS.some((r) => pathname.startsWith(r))
  const roleMeta = ROLE_BY_ID[role]
  // Sobre el mapa no hay barra: cada botón flota con su propio fondo.
  const flotante = pathname.startsWith('/mapa')

  return (
    <header
      className={`flex h-16 shrink-0 items-center gap-2 px-3 sm:px-5 ${
        flotante
          ? 'pointer-events-none absolute inset-x-0 top-0 z-20 *:pointer-events-auto'
          : 'border-b border-border bg-card sm:gap-4'
      }`}
    >
      <Link
        to="/"
        className={`flex shrink-0 items-center gap-2.5 ${flotante ? 'h-11 rounded-full bg-card px-1 shadow-md md:pr-4' : 'rounded-lg'}`}
        aria-label="Ir al inicio"
      >
        <span className={`grid size-9 shrink-0 place-items-center bg-brand-azul text-white ${flotante ? 'rounded-full' : 'rounded-xl'}`}>
          <Compass className="size-5" />
        </span>
        <span className="hidden leading-tight md:block">
          <strong className="block text-base font-bold tracking-tight">Cartografía Creativa</strong>
          <span className="block text-xs text-muted-foreground">Distrito Tlalpan</span>
        </span>
      </Link>

      <nav className={`flex gap-1 ${flotante ? 'rounded-full bg-card shadow-md' : ''}`} aria-label="Secciones">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `flex h-11 items-center gap-2 rounded-full px-3 text-base font-semibold transition-colors sm:px-4 ${
                isActive ? 'bg-primary/10 text-brand-azul-700' : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              }`
            }
          >
            <item.icon className="hidden size-5 sm:block" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="ml-auto flex min-w-0 items-center gap-3">
        {esInterna && (
          <>
            <div className="hidden h-9 w-64 items-center gap-2 rounded-[10px] border border-border bg-background px-2.5 md:flex">
              <Search className="size-3.75 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar actor, disciplina, colonia…"
                aria-label="Buscar"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="h-auto border-0 bg-transparent p-0 text-[13px] shadow-none focus-visible:ring-0"
              />
            </div>
            <button
              type="button"
              onClick={() => openModal('roleSwitcher')}
              aria-label="Cambiar rol de la demostración"
              className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-xs font-semibold hover:bg-accent"
            >
              {roleMeta.nombre}
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => openModal('wizard')}
          aria-label="Agregar un lugar"
          className={`flex h-11 shrink-0 items-center gap-2 rounded-full bg-brand-alerta px-3 text-base font-semibold text-white transition-colors hover:bg-brand-alerta/90 sm:px-5 ${flotante ? 'shadow-md' : ''}`}
        >
          <Plus className="size-5" />
          <span>
            Agregar<span className="hidden sm:inline"> un lugar</span>
          </span>
        </button>
      </div>
    </header>
  )
}
