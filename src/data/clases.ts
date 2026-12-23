import totales from '@/data/denue-totales.json'
import type { CategoriaId, ComunidadId } from '@/types/taxonomy'

/** Clase de actividad del SCIAN 2023, tal como la usa el DENUE. */
export interface Clase {
  codigo: string
  /** Nombre oficial, abreviado cuando es muy largo. */
  nombre: string
  categoria: CategoriaId
  /** La primera es la principal: da el color y el dibujo del pin. */
  comunidades: ComunidadId[]
  total: number
}

type Fila = [codigo: string, nombre: string, categoria: CategoriaId, ...comunidades: ComunidadId[]]

// Aquí se decide en qué actividad y tipo aparece cada clase del DENUE.
const FILAS: Fila[] = [
  ['323111', 'Impresión de libros, periódicos y revistas', 'negocio', 'literatura'],
  ['465312', 'Venta de libros', 'negocio', 'literatura'],
  ['466313', 'Venta de antigüedades y obras de arte', 'negocio', 'visuales', 'patrimonio'],
  ['512111', 'Producción de películas', 'negocio', 'medios'],
  ['512112', 'Producción de programas de televisión', 'negocio', 'medios'],
  ['512113', 'Producción de videoclips, comerciales y otros videos', 'negocio', 'medios'],
  ['512120', 'Distribución de películas', 'negocio', 'medios'],
  ['512130', 'Cine (exhibición de películas)', 'espacio', 'medios'],
  ['512190', 'Postproducción de cine y video', 'negocio', 'medios'],
  ['512230', 'Editoras de música', 'negocio', 'musica'],
  ['512240', 'Grabación de discos y videos musicales', 'negocio', 'musica'],
  ['512250', 'Productoras y distribuidoras de discos', 'negocio', 'musica'],
  ['512290', 'Otros servicios de grabación de sonido', 'negocio', 'musica'],
  ['513121', 'Edición de revistas en formato electrónico', 'negocio', 'literatura'],
  ['513122', 'Edición e impresión de revistas', 'negocio', 'literatura'],
  ['513131', 'Edición de libros en formato electrónico', 'negocio', 'literatura'],
  ['513132', 'Edición e impresión de libros', 'negocio', 'literatura'],
  ['513191', 'Edición de otros materiales en formato electrónico', 'negocio', 'literatura'],
  ['513192', 'Edición e impresión de otros materiales', 'negocio', 'literatura'],
  ['516110', 'Estación de radio', 'negocio', 'medios'],
  ['516120', 'Estación de televisión', 'negocio', 'medios'],
  ['516210', 'Audio y video por internet, cadenas de radio y televisión', 'negocio', 'medios'],
  ['519211', 'Biblioteca o archivo del sector privado', 'espacio', 'literatura', 'educacion'],
  ['519290', 'Portales de internet y servicios de información', 'negocio', 'medios'],
  ['531115', 'Renta de teatros, estadios y auditorios', 'espacio', 'gestion', 'escenicas'],
  ['541320', 'Arquitectura de paisaje y urbanismo', 'negocio', 'visuales'],
  ['541340', 'Servicios de dibujo', 'negocio', 'visuales'],
  ['541370', 'Elaboración de mapas', 'negocio', 'visuales'],
  ['541410', 'Diseño y decoración de interiores', 'negocio', 'visuales'],
  ['541420', 'Diseño industrial', 'negocio', 'visuales'],
  ['541430', 'Diseño gráfico', 'negocio', 'visuales'],
  ['541490', 'Diseño de modas y otros diseños', 'negocio', 'visuales'],
  ['541721', 'Investigación en ciencias sociales y humanidades', 'academia', 'educacion'],
  ['541920', 'Fotografía y videograbación', 'negocio', 'medios'],
  ['541990', 'Otros servicios profesionales, científicos y técnicos', 'negocio', 'gestion'],
  ['611611', 'Escuela de arte del sector privado', 'academia', 'educacion'],
  ['611612', 'Escuela de arte del sector público', 'academia', 'educacion'],
  ['711111', 'Compañía de teatro', 'colectivo', 'escenicas'],
  ['711121', 'Compañía de danza', 'colectivo', 'escenicas'],
  ['711131', 'Cantantes y grupos musicales', 'colectivo', 'musica'],
  ['711191', 'Otros grupos de espectáculos artísticos', 'colectivo', 'escenicas'],
  ['711311', 'Lugar de espectáculos del sector privado', 'espacio', 'gestion', 'escenicas'],
  ['711312', 'Lugar de espectáculos del sector público', 'espacio', 'gestion', 'escenicas'],
  ['711320', 'Promotores de espectáculos sin lugar propio', 'programa', 'gestion'],
  ['711510', 'Artistas, escritores y técnicos independientes', 'creador', 'visuales', 'escenicas', 'literatura'],
  ['712111', 'Museo del sector privado', 'espacio', 'patrimonio', 'visuales'],
  ['712120', 'Sitio histórico', 'espacio', 'patrimonio'],
  ['813230', 'Asociaciones y organizaciones civiles', 'colectivo', 'comunitaria'],
]

export const CLASES: Clase[] = FILAS.map(([codigo, nombre, categoria, ...comunidades]) => ({
  codigo,
  nombre,
  categoria,
  comunidades,
  total: (totales as Record<string, number>)[codigo] ?? 0,
}))

export const CLASE_BY_CODIGO = new Map(CLASES.map((c) => [c.codigo, c]))
export const DENUE_TOTAL = CLASES.reduce((n, c) => n + c.total, 0)
