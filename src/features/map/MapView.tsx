import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Plus } from 'lucide-react'
import { useAppStore } from '@/store'
import { ENTIDADES } from '@/data/entidades'
import { useVisibleFichas } from '@/hooks/useVisibleFichas'
import { ENTIDADES_URL, municipiosUrl, useZonas } from '@/lib/geo'
import { contarPorZona } from '@/lib/contarPorZona'
import { useConteosDenue, useLugares } from '@/services/lugaresService'
import { tipoDeMunicipio } from '@/lib/municipio'
import { ActivityBar } from '@/features/map/components/ActivityBar'
import { MapCanvas } from '@/features/map/components/MapCanvas'
import { MapFilters } from '@/features/map/components/MapFilters'
import { FichaPanel } from '@/features/map/components/ficha-panel/FichaPanel'
import { ALTO_ACTIVIDADES } from '@/map/style'
import { useFichaUrlSync } from '@/features/map/hooks/useFichaUrlSync'
import { useMapaUrl } from '@/features/map/hooks/useMapaUrl'
import { SelectNativo } from '@/shared/components/form/SelectNativo'

const lugares = (n: number) => `${n.toLocaleString('es-MX')} ${n === 1 ? 'lugar' : 'lugares'}`

export function MapView() {
  const { actividad, entidad, municipioId, setActividad, setZona } = useMapaUrl()
  const setCommunity = useAppStore((s) => s.setCommunity)
  const clearFilters = useAppStore((s) => s.clearFilters)
  const closeFicha = useAppStore((s) => s.closeFicha)
  const openModal = useAppStore((s) => s.openModal)
  const updateWizardDraft = useAppStore((s) => s.updateWizardDraft)
  const hayFiltros = useAppStore(
    (s) => s.query.trim() !== '' || s.activeCategories.size > 0 || s.activeFormalities.size > 0,
  )

  const pais = useZonas(ENTIDADES_URL)
  const estado = useZonas(entidad ? municipiosUrl(entidad.id) : null)
  const municipios = estado.zonas
  const municipio = useMemo(
    () => municipios?.features.find((f) => f.properties.id === municipioId)?.properties ?? null,
    [municipios, municipioId],
  )
  const tipo = tipoDeMunicipio(entidad?.id ?? '')

  const actividadId = actividad?.id ?? null
  useEffect(() => setCommunity(actividadId), [actividadId, setCommunity])
  useFichaUrlSync()

  // Al alejarse de un municipio (también con "atrás") se cierra la ficha abierta.
  const municipioPrevio = useRef(municipioId)
  useEffect(() => {
    if (municipioPrevio.current && !municipioId) closeFicha()
    municipioPrevio.current = municipioId
  }, [municipioId, closeFicha])

  // El país se cuenta con una tabla; los lugares se bajan al abrir una entidad.
  // Buscar por nombre en todo México sí necesita tenerlos todos.
  const buscando = useAppStore((s) => s.query.trim().length > 0)
  // También un enlace a un lugar que no dice en qué estado está.
  const enlaceSinZona = useAppStore((s) => s.selectedFichaId?.startsWith('DENUE-') ?? false)
  const lugaresZona = useLugares(entidad?.id ?? (buscando || enlaceSinZona ? 'todas' : null))
  const tabla = useConteosDenue()
  const cargadas = useAppStore((s) => s.entidadesCargadas)
  const query = useAppStore((s) => s.query)
  const activeCategories = useAppStore((s) => s.activeCategories)
  const activeFormalities = useAppStore((s) => s.activeFormalities)
  const activeCommunities = useAppStore((s) => s.activeCommunities)

  const visibles = useVisibleFichas()
  const sinActividad = useVisibleFichas({ ignorarActividad: true })
  const conteos = useMemo(
    () =>
      contarPorZona(visibles, tabla.conteos, cargadas, {
        query,
        activeCategories,
        activeCommunities,
        activeFormalities,
      }),
    [visibles, tabla.conteos, cargadas, query, activeCategories, activeCommunities, activeFormalities],
  )
  const total = useMemo(() => ENTIDADES.reduce((n, e) => n + (conteos.get(e.id) ?? 0), 0), [conteos])

  const enMunicipio = useMemo(
    () => (municipioId ? visibles.filter((f) => f.municipio.clave === municipioId) : []),
    [visibles, municipioId],
  )
  const paraActividades = useMemo(
    () => (municipioId ? sinActividad.filter((f) => f.municipio.clave === municipioId) : []),
    [sinActividad, municipioId],
  )

  const conBarra = municipio !== null && paraActividades.length > 0
  const [arribaRef, arriba] = useAlto()

  function borrarFiltros() {
    clearFilters()
    if (actividadId) setActividad(null)
  }

  function agregarAqui() {
    if (municipio && entidad) {
      updateWizardDraft({
        municipio: { clave: municipio.id, nombre: municipio.nombre, entidad: entidad.nombre },
        colonia: '',
        lon: municipio.etiqueta[0],
        lat: municipio.etiqueta[1],
      })
    }
    openModal('wizard')
  }

  const cargas = [entidad ? estado : pais, tabla, lugaresZona]
  const error = cargas.some((c) => c.error)
  const cargando = !(entidad ? estado.zonas : pais.zonas) || !tabla.conteos || !lugaresZona.listo
  const filtrando = hayFiltros || actividadId !== null
  const vacio = !cargando && (municipio ? enMunicipio.length === 0 : filtrando && total === 0)

  const opciones = useMemo(() => {
    const zonas = entidad ? (municipios?.features.map((f) => f.properties) ?? []) : ENTIDADES
    return [...zonas].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
  }, [entidad, municipios])

  const titulo =
    cargando && (buscando || municipioId)
      ? 'Buscando lugares…'
      : municipio
        ? `${municipio.nombre}: ${lugares(enMunicipio.length)}`
        : entidad
          ? `${entidad.nombre}: ${lugares(conteos.get(entidad.id) ?? 0)}`
          : `México: ${lugares(total)}`

  return (
    <div
      className="relative flex min-w-0 flex-1 overflow-hidden"
      style={{ '--arriba': `${arriba}px`, '--abajo': `${conBarra ? ALTO_ACTIVIDADES : 0}px` } as React.CSSProperties}
    >
      {/* Todo flota sobre el mapa; el relleno superior es el del menú principal. */}
      <div ref={arribaRef} className="pointer-events-none absolute inset-x-0 top-0 z-10 pt-16">
        <MapFilters
          actividad={actividad}
          onQuitarActividad={() => setActividad(null)}
          hayFiltros={filtrando}
          onBorrar={borrarFiltros}
        />
      </div>

      <MapCanvas
        fichas={enMunicipio}
        conteos={conteos}
        entidades={pais.zonas}
        municipios={municipios}
        entidad={entidad}
        municipio={municipio}
        actividad={actividad}
        onElegirZona={setZona}
        arriba={arriba}
      />

      <div className="pointer-events-none absolute left-3 right-18 top-(--arriba) z-10 flex flex-col items-start gap-2 sm:left-5">
        {entidad && (
          <button
            type="button"
            onClick={() => setZona(municipioId ? entidad.id : null)}
            className="pointer-events-auto flex h-11 max-w-full items-center gap-2 rounded-full bg-primary px-5 text-base font-semibold text-primary-foreground shadow-lg hover:bg-brand-azul-700"
          >
            <ArrowLeft className="size-5 shrink-0" />
            <span className="truncate">{municipioId ? `Volver a ${entidad.nombre}` : 'Ver todo México'}</span>
          </button>
        )}
        <div className="pointer-events-auto max-w-full rounded-2xl bg-card px-4 py-3 shadow-lg sm:w-72">
          <h1 aria-live="polite" className="text-lg font-bold leading-tight">
            {titulo}
          </h1>
          {!municipioId && (
            <SelectNativo
              aria-label={entidad ? `Elige ${tipo.articulo}` : 'Elige un estado'}
              className="mt-2 w-full"
              value=""
              disabled={opciones.length === 0}
              onChange={(e) => setZona(e.target.value)}
            >
              <option value="" disabled>
                {entidad ? `Toca o elige ${tipo.articulo}` : 'Toca o elige un estado'}
              </option>
              {opciones.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.nombre} ({(conteos.get(z.id) ?? 0).toLocaleString('es-MX')})
                </option>
              ))}
            </SelectNativo>
          )}
          {!municipioId && (
            <p className="mt-2 hidden text-sm text-muted-foreground sm:block">Más azul, más lugares.</p>
          )}
        </div>
      </div>

      {error ? (
        <Aviso
          titulo="No pudimos cargar el mapa"
          texto="Revisa tu internet."
          boton="Intentar otra vez"
          onClick={() => cargas.forEach((c) => c.error && c.reintentar())}
        />
      ) : cargando ? (
        <p role="status" className="absolute inset-x-0 bottom-[calc(var(--abajo)+2rem)] z-10 mx-auto w-fit rounded-full bg-card px-5 py-2.5 text-base font-semibold shadow-lg">
          {buscando && !entidad ? 'Buscando en todo México…' : 'Cargando…'}
        </p>
      ) : vacio && filtrando ? (
        <Aviso
          titulo="No encontramos lugares así"
          texto="Borra los filtros para ver más."
          boton="Borrar filtros"
          onClick={borrarFiltros}
        />
      ) : vacio ? (
        <Aviso
          titulo="Todavía no hay lugares aquí"
          texto="¿Conoces uno? Ayúdanos a agregarlo."
          boton={
            <>
              <Plus className="size-5" /> Agregar un lugar
            </>
          }
          onClick={agregarAqui}
        />
      ) : null}

      {conBarra && (
        <ActivityBar fichas={paraActividades} actividadId={actividadId} onElegir={setActividad} />
      )}
      <FichaPanel />
    </div>
  )
}

/** Alto en pantalla de un elemento, al día cuando cambia. */
function useAlto() {
  const ref = useRef<HTMLDivElement>(null)
  const [alto, setAlto] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const medir = () => setAlto(el.offsetHeight)
    medir()
    const observer = new ResizeObserver(medir)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, alto] as const
}

interface AvisoProps {
  titulo: string
  texto: string
  boton: React.ReactNode
  onClick: () => void
}

function Aviso({ titulo, texto, boton, onClick }: AvisoProps) {
  return (
    <div className="absolute inset-x-4 bottom-[calc(var(--abajo)+1.5rem)] z-10 mx-auto max-w-100 rounded-2xl bg-card p-5 text-center shadow-xl">
      <p className="text-lg font-bold">{titulo}</p>
      <p className="mb-4 mt-1 text-base text-muted-foreground">{texto}</p>
      <button
        type="button"
        onClick={onClick}
        className="mx-auto flex h-12 items-center gap-2 rounded-full bg-brand-alerta px-6 text-base font-semibold text-white hover:bg-brand-alerta/90"
      >
        {boton}
      </button>
    </div>
  )
}
