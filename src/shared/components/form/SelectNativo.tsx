import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * `<select>` del sistema: con cientos de municipios es más ágil que uno hecho a
 * mano, y en el celular abre la rueda de opciones que la gente ya conoce.
 */
export function SelectNativo({ className, children, ...props }: React.ComponentProps<'select'>) {
  return (
    <span className={cn('relative inline-flex h-10 rounded-xl border border-input bg-card', className)}>
      <select
        className="h-full w-full cursor-pointer appearance-none rounded-[inherit] bg-transparent pl-3.5 pr-10 text-[15px] outline-none focus-visible:ring-3 focus-visible:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-50"
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4.5 -translate-y-1/2 text-muted-foreground" />
    </span>
  )
}
