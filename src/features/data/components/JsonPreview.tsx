import { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAppStore } from '@/store'
import { toGeoJSON } from '@/services/exportService'

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// Resaltado ingenuo por regex — deliberadamente simple, igual que el
// prototipo original, para no traer una dependencia de syntax-highlighting
// completa por un solo bloque de código estático.
function colorize(json: string): string {
  return escapeHtml(json)
    .replace(/"([^"]+)":/g, '<span class="text-brand-cielo">"$1"</span>:')
    .replace(/: "([^"]*)"/g, ': <span class="text-brand-ok">"$1"</span>')
}

export function JsonPreview() {
  const fichas = useAppStore((s) => s.fichas)

  const html = useMemo(() => {
    // role fijo a 'visitante': esta vista previa representa lo que ve el
    // público, no el rol de demo actualmente seleccionado.
    const muestra = toGeoJSON(fichas.slice(0, 1), 'visitante')
    return colorize(JSON.stringify(muestra, null, 2))
  }, [fichas])

  return (
    <Card className="overflow-hidden rounded-xl border-none bg-brand-basalto py-0">
      <CardHeader className="border-b border-white/10 py-3.5">
        <CardTitle className="text-[13px] text-white/85">Respuesta de ejemplo</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto px-4.5 py-4">
        <pre className="font-mono-label text-[11.8px] leading-relaxed text-[#C9D9EC]">
          <code dangerouslySetInnerHTML={{ __html: html }} />
        </pre>
      </CardContent>
    </Card>
  )
}
