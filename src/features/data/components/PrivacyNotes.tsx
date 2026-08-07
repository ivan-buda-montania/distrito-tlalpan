import { Card, CardContent } from '@/components/ui/card'

const NOTAS = [
  {
    titulo: 'Coordenadas aproximadas',
    texto:
      'Los actores marcados como "aproximados" nunca publican su coordenada exacta en las descargas abiertas — se sustituye por un punto dentro de ~400 m del centro de su colonia.',
  },
  {
    titulo: 'Contacto directo',
    texto:
      'Teléfono y correo solo se incluyen en las descargas si el actor los marcó como públicos. El resto se sirve únicamente dentro de la plataforma, a usuarios registrados o moderadores.',
  },
  {
    titulo: 'Licencia de los datos',
    texto:
      'La información no sensible se publica bajo licencia CC BY 4.0. Los datos de contacto se tratan conforme a la LGPDPPSO y no se incluyen en el dataset abierto salvo consentimiento explícito.',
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
