import { toast } from 'sonner'
import { FileJson, FileSpreadsheet, Map as MapIcon } from 'lucide-react'
import { useAppStore } from '@/store'
import { useLugares } from '@/services/lugaresService'
import { toGeoJSON, toCSV, downloadFile } from '@/services/exportService'
import { DownloadCard } from '@/features/data/components/DownloadCard'
import { ApiDocsBlock } from '@/features/data/components/ApiDocsBlock'
import { JsonPreview } from '@/features/data/components/JsonPreview'
import { AvisoCarga } from '@/shared/components/AvisoCarga'
import { PrivacyNotes } from '@/features/data/components/PrivacyNotes'

export function DataApiView() {
  const fichas = useAppStore((s) => s.fichas)

  const { listo } = useLugares('todas')

  function descargarGeoJSON() {
    // Siempre como 'visitante': este es el dataset público, no una vista
    // personal filtrada por el rol de demo activo.
    const geojson = toGeoJSON(fichas, 'visitante')
    downloadFile(
      'lugares-culturales-mexico.geojson',
      JSON.stringify(geojson, null, 2),
      'application/geo+json',
    )
    toast.success(`Se exportaron ${fichas.length} registros a GeoJSON.`)
  }

  function descargarCSV() {
    downloadFile('lugares-culturales-mexico.csv', toCSV(fichas, 'visitante'), 'text/csv;charset=utf-8')
    toast.success(`Se exportaron ${fichas.length} registros a CSV.`)
  }

  function descargarShapefile() {
    toast.info('El paquete Shapefile se genera del lado del servidor — no disponible en este prototipo.')
  }

  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="mx-auto max-w-220 space-y-7 px-6 py-7 sm:px-7.5">
        <div>
          <h1 className="text-[25px] font-extrabold tracking-tight">Datos y API</h1>
          <p className="mt-1 max-w-160 text-[13.5px] text-muted-foreground">
            Descarga el dataset abierto de lugares culturales de México (INEGI, DENUE, noviembre de 2026) o consulta la API de
            solo lectura. Toda descarga respeta las mismas reglas de privacidad que la plataforma.
          </p>
        </div>

        <AvisoCarga />

        <div className="grid gap-3.5 sm:grid-cols-3">
          <DownloadCard
            icon={MapIcon}
            titulo="GeoJSON"
            descripcion="Colección completa con geometría de punto, lista para cualquier SIG."
            etiquetaBoton="Descargar .geojson"
            deshabilitado={!listo}
            onDescargar={descargarGeoJSON}
          />
          <DownloadCard
            icon={FileSpreadsheet}
            titulo="CSV"
            descripcion="Tabla plana con las columnas principales, compatible con hojas de cálculo."
            etiquetaBoton="Descargar .csv"
            deshabilitado={!listo}
            onDescargar={descargarCSV}
          />
          <DownloadCard
            icon={FileJson}
            titulo="Shapefile"
            descripcion="Paquete .shp/.dbf/.shx generado del lado del servidor bajo demanda."
            etiquetaBoton="Solicitar .zip"
            onDescargar={descargarShapefile}
          />
        </div>

        <ApiDocsBlock />
        <JsonPreview />
        <PrivacyNotes />
      </div>
    </div>
  )
}
