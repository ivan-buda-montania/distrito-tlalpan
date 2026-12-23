import type { Ficha } from '@/types/ficha'
import type { CategoriaId, ComunidadId, FormalidadId } from '@/types/taxonomy'

export interface Filtros {
  query: string
  /** En los tres conjuntos, vacío significa "todos". */
  activeCategories: ReadonlySet<CategoriaId>
  activeCommunities: ReadonlySet<ComunidadId>
  activeFormalities: ReadonlySet<FormalidadId>
}

/** Minúsculas y sin acentos: "musica" encuentra "Música". */
function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

/** Texto buscable de cada ficha, calculado una vez: son decenas de miles. */
const textos = new WeakMap<Ficha, string>()

function textoDe(f: Ficha): string {
  let texto = textos.get(f)
  if (texto === undefined) {
    texto = normalizar(
      [f.nombre, f.colonia, f.municipio.nombre, ...f.disciplinas, f.descripcion, f.obra, f.denue?.actividad, f.id].join(' '),
    )
    textos.set(f, texto)
  }
  return texto
}

export function filtrarFichas(fichas: Ficha[], filtros: Filtros): Ficha[] {
  const { activeCategories, activeCommunities, activeFormalities } = filtros
  const q = normalizar(filtros.query.trim())

  return fichas.filter((f) => {
    if (activeCategories.size && !activeCategories.has(f.categoria)) return false
    if (activeCommunities.size && !f.comunidades.some((c) => activeCommunities.has(c))) return false
    if (activeFormalities.size && !(f.formalidad && activeFormalities.has(f.formalidad))) return false
    if (!q) return true
    return textoDe(f).includes(q)
  })
}
