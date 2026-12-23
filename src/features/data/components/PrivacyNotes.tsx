import { Card, CardContent } from '@/components/ui/card'

const NOTAS = [
  {
    titulo: 'Coordenadas aproximadas',
    texto:
      'Los actores marcados como "aproximados" nunca publican su coordenada exacta en las descargas abiertas — se sustituye por un punto a unos ~400 m (del centro de su colonia o de una cuadrícula).',
  },
  {
    titulo: 'Contacto directo',
    texto:
      'El GeoJSON incluye el correo que el INEGI publica en el DENUE; en los lugares registrados aquí, solo si el actor lo marcó como público. El CSV no trae contactos. El resto se sirve únicamente dentro de la plataforma, a usuarios registrados o moderadores.',
  },
  {
    titulo: 'Licencia de los datos',
    texto:
      'Los lugares del DENUE (noviembre de 2026) son del INEGI: al usarlos, cita la fuente y respeta sus términos de libre uso. Los registrados aquí se publican bajo CC BY 4.0 y sus contactos se tratan conforme a la LGPDPPSO.',
  },
]

export function PrivacyNotes() {
  return (
    <div className="grid gap-3.5 sm:grid-cols-3">
      {NOTAS.map((n) => (
        <Card key={n.titulo} className="rounded-xl">
          <CardContent className="px-4.5">
            <b className="block text-[12.8px] font-semibold">{n.titulo}</b>
            <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">{n.texto}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
