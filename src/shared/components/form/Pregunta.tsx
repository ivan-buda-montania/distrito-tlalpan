import { Label } from '@/components/ui/label'

interface PreguntaProps {
  texto: string
  /** id del campo; sin él (listas de botones, selectores) se etiqueta como grupo. */
  htmlFor?: string
  necesaria?: boolean
  ayuda?: string
  children: React.ReactNode
}

/** Pregunta de formulario en lenguaje sencillo, con ayuda opcional debajo. */
export function Pregunta({ texto, htmlFor, necesaria = false, ayuda, children }: PreguntaProps) {
  const titulo = necesaria ? `${texto} *` : texto
  return (
    <div className="space-y-2" {...(htmlFor ? {} : { role: 'group', 'aria-label': titulo })}>
      <div className="space-y-1">
        {htmlFor ? (
          <Label htmlFor={htmlFor} className="text-[15px] font-semibold leading-snug">
            {titulo}
          </Label>
        ) : (
          <p className="text-[15px] font-semibold leading-snug">{titulo}</p>
        )}
        {ayuda && <p className="text-sm leading-snug text-muted-foreground">{ayuda}</p>}
      </div>
      {children}
    </div>
  )
}
