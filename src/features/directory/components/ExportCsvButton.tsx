import { toast } from 'sonner'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/store'
import { useVisibleFichas } from '@/hooks/useVisibleFichas'
import { toCSV, downloadFile } from '@/services/exportService'

export function ExportCsvButton() {
  const fichas = useVisibleFichas()
  const role = useAppStore((s) => s.role)

  function exportar() {
    downloadFile('tlalpan-ecosistema-creativo.csv', toCSV(fichas, role), 'text/csv;charset=utf-8')
    toast.success(`Se exportaron ${fichas.length} registros a CSV.`)
  }

  return (
    <Button variant="outline" size="sm" onClick={exportar}>
      <Download className="size-3.5" /> Exportar CSV
    </Button>
  )
}
