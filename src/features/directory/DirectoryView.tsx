import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { KpiTiles } from '@/features/directory/components/KpiTiles'
import { CategoryBarChart } from '@/features/directory/components/CategoryBarChart'
import { FichaTable } from '@/features/directory/components/FichaTable'
import { ExportCsvButton } from '@/features/directory/components/ExportCsvButton'
import { AvisoCarga } from '@/shared/components/AvisoCarga'
import { BreadcrumbChips } from '@/shared/components/filters/BreadcrumbChips'

export function DirectoryView() {
  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="mx-auto max-w-295 space-y-6 px-6 py-7 sm:px-7.5">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h1 className="text-[25px] font-extrabold tracking-tight">Directorio</h1>
            <p className="mt-1 max-w-155 text-[13.5px] text-muted-foreground">
              Todos los actores culturales del país, filtrables por categoría,
              comunidad temática y formalidad.
            </p>
          </div>
          <ExportCsvButton />
        </div>

        <BreadcrumbChips className="static mt-0 max-w-none" />

        <AvisoCarga />

        <KpiTiles />

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_22rem]">
          <Card className="rounded-2xl py-0">
            <CardContent className="p-0">
              <FichaTable />
            </CardContent>
          </Card>

          <Card className="h-fit rounded-2xl">
            <CardHeader>
              <CardTitle className="text-[14.5px]">Composición del ecosistema</CardTitle>
            </CardHeader>
            <CardContent>
              <CategoryBarChart />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
