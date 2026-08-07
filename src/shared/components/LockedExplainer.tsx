import { Lock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface LockedExplainerProps {
  titulo: string
  descripcion: string
  children?: React.ReactNode
}

export function LockedExplainer({ titulo, descripcion, children }: LockedExplainerProps) {
  return (
    <div className="mx-auto mt-16 max-w-md">
      <Card className="rounded-3xl border-border/80 shadow-sm">
        <CardContent className="flex flex-col items-center gap-4 px-9 py-10 text-center">
          <div className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-primary/15 to-brand-tezontle/15 text-primary">
            <Lock className="size-6" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold">{titulo}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{descripcion}</p>
          </div>
          {children}
        </CardContent>
      </Card>
    </div>
  )
}
