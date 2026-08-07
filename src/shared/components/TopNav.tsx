import { NavLink } from 'react-router-dom'
import { Compass, Lock, Search, Plus, ChevronDown, Sun, Moon, Monitor } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/store'
import { NAV_ITEMS } from '@/shared/nav'
import { ROLE_BY_ID } from '@/types/role'
import type { Theme } from '@/store/uiSlice'

const THEME_CYCLE: Record<Theme, Theme> = {
  light: 'dark',
  dark: 'system',
  system: 'light',
}

const THEME_ICON: Record<Theme, React.ComponentType<{ className?: string }>> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
}

export function TopNav() {
  const role = useAppStore((s) => s.role)
  const theme = useAppStore((s) => s.theme)
  const setTheme = useAppStore((s) => s.setTheme)
  const openModal = useAppStore((s) => s.openModal)
  const query = useAppStore((s) => s.query)
  const setQuery = useAppStore((s) => s.setQuery)
  const pendientes = useAppStore((s) => s.pendientes)
  const ediciones = useAppStore((s) => s.ediciones)
  const reportes = useAppStore((s) => s.reportes)

  const roleMeta = ROLE_BY_ID[role]
  const ThemeIcon = THEME_ICON[theme]
  const pendientesConteo =
    pendientes.length + ediciones.length + reportes.filter((r) => r.estado === 'abierto').length

  return (
    <header className="flex h-15 shrink-0 items-center gap-3.5 border-b border-border bg-card px-4">
      <div className="flex h-8 items-center gap-2.5 border-r border-border pr-3.5">
        <div className="grid size-7.5 shrink-0 place-items-center rounded-[9px] bg-gradient-to-br from-brand-basalto via-brand-azul to-brand-tezontle text-white shadow-sm">
          <Compass className="size-4" />
        </div>
        <div className="hidden leading-tight sm:block">
          <strong className="block text-[13.5px] font-bold tracking-tight">
            Cartografía Creativa
          </strong>
          <span className="font-mono-label block text-[9.5px] text-muted-foreground">
            Distrito Tlalpan
          </span>
        </div>
      </div>

      <nav className="ml-1.5 flex gap-0.5" aria-label="Secciones">
        {NAV_ITEMS.map((item) => {
          const locked = item.roles ? !item.roles.includes(role) : false
          const Icon = locked ? Lock : item.icon
          const mostrarConteo = item.id === 'moderacion' && !locked && pendientesConteo > 0
          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'bg-accent text-foreground font-semibold'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                } ${locked ? 'opacity-50' : ''}`
              }
            >
              <Icon className="size-3.75" />
              <span className="hidden sm:inline">{item.label}</span>
              {mostrarConteo && (
                <span className="font-mono-label min-w-4 rounded-full bg-brand-tezontle px-1.25 text-center text-[10px] font-semibold text-white">
                  {pendientesConteo}
                </span>
              )}
            </NavLink>
          )
        })}
      </nav>

      <div className="ml-auto flex max-w-100 flex-1 items-center gap-2 rounded-[10px] border border-border bg-background px-2.5 h-9">
        <Search className="size-3.75 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Buscar actor, disciplina, colonia…"
          aria-label="Buscar en el mapa"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-auto border-0 bg-transparent p-0 text-[13px] shadow-none focus-visible:ring-0"
        />
      </div>

      <Button
        size="sm"
        onClick={() => openModal('wizard')}
        className="bg-brand-tezontle text-white hover:bg-brand-tezontle/90"
      >
        <Plus className="size-4" />
        <span className="hidden sm:inline">Registrar ficha</span>
      </Button>

      <Button
        variant="ghost"
        size="icon"
        aria-label="Cambiar tema"
        onClick={() => setTheme(THEME_CYCLE[theme])}
      >
        <ThemeIcon className="size-4" />
      </Button>

      <button
        type="button"
        onClick={() => openModal('roleSwitcher')}
        aria-label="Cambiar rol de la demostración"
        className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-2.25 hover:border-muted-foreground/40"
      >
        <span className="font-mono-label grid size-6.5 place-items-center rounded-full bg-gradient-to-br from-brand-azul to-brand-tezontle text-[10.5px] font-semibold text-white">
          {roleMeta.abreviatura}
        </span>
        <span className="hidden text-left leading-tight md:block">
          <b className="block text-xs font-semibold">{roleMeta.nombre}</b>
          <span className="font-mono-label block text-[9px] text-muted-foreground">
            rol de demo
          </span>
        </span>
        <ChevronDown className="size-3.5 text-muted-foreground" />
      </button>
    </header>
  )
}
