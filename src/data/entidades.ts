import type { Zona } from '@/lib/geo'

/** Las 32 entidades federativas. Mismos datos que `public/geo/entidades.json`, sin polígonos. */
export const ENTIDADES: Zona[] = [
  { id: '01', nombre: 'Aguascalientes', etiqueta: [-102.361, 22.0052], bounds: [-102.8709, 21.6223, -101.8353, 22.42] },
  { id: '02', nombre: 'Baja California', etiqueta: [-115.6151, 31.3985], bounds: [-117.1245, 28, -112.7648, 32.7187] },
  { id: '03', nombre: 'Baja California Sur', etiqueta: [-111.5654, 25.2574], bounds: [-115.0522, 22.8721, -109.4249, 28] },
  { id: '04', nombre: 'Campeche', etiqueta: [-90.2164, 18.6931], bounds: [-92.4688, 17.8129, -89.1212, 20.8483] },
  { id: '05', nombre: 'Coahuila', etiqueta: [-102.2114, 27.3509], bounds: [-103.9439, 24.5427, -99.8432, 29.8778] },
  { id: '06', nombre: 'Colima', etiqueta: [-103.9139, 19.1387], bounds: [-104.6902, 18.684, -103.4863, 19.5125] },
  { id: '07', nombre: 'Chiapas', etiqueta: [-92.5178, 16.4873], bounds: [-94.1392, 14.5321, -90.3913, 17.9813] },
  { id: '08', nombre: 'Chihuahua', etiqueta: [-106.4688, 28.8087], bounds: [-109.0749, 25.5719, -103.307, 31.7838] },
  { id: '09', nombre: 'Ciudad de México', etiqueta: [-99.1429, 19.2762], bounds: [-99.3649, 19.0482, -98.9524, 19.5862] },
  { id: '10', nombre: 'Durango', etiqueta: [-104.9139, 24.9238], bounds: [-107.2101, 22.346, -102.4798, 26.8449] },
  { id: '11', nombre: 'Guanajuato', etiqueta: [-101.104, 20.9402], bounds: [-102.0963, 19.9131, -99.6713, 21.8394] },
  { id: '12', nombre: 'Guerrero', etiqueta: [-99.9101, 17.6852], bounds: [-102.1841, 16.316, -98.0073, 18.8871] },
  { id: '13', nombre: 'Hidalgo', etiqueta: [-99.0053, 20.4913], bounds: [-99.8591, 19.6024, -97.985, 21.3894] },
  { id: '14', nombre: 'Jalisco', etiqueta: [-103.6417, 20.4805], bounds: [-105.6952, 18.9261, -101.5105, 22.7501] },
  { id: '15', nombre: 'Estado de México', etiqueta: [-99.7566, 19.3762], bounds: [-100.6131, 18.3681, -98.5969, 20.2859] },
  { id: '16', nombre: 'Michoacán', etiqueta: [-101.879, 19.2939], bounds: [-103.7379, 17.9155, -100.0949, 20.3841] },
  { id: '17', nombre: 'Morelos', etiqueta: [-99.0743, 18.7424], bounds: [-99.4944, 18.3326, -98.6329, 19.1317] },
  { id: '18', nombre: 'Nayarit', etiqueta: [-104.8336, 21.8134], bounds: [-106.6533, 20.652, -103.7413, 23.0841] },
  { id: '19', nombre: 'Nuevo León', etiqueta: [-99.7621, 25.7412], bounds: [-101.2068, 23.1627, -98.4216, 27.7991] },
  { id: '20', nombre: 'Oaxaca', etiqueta: [-96.5257, 16.8594], bounds: [-98.5526, 15.6577, -93.8674, 18.6559] },
  { id: '21', nombre: 'Puebla', etiqueta: [-98.0582, 18.6588], bounds: [-99.066, 17.866, -96.7286, 20.8343] },
  { id: '22', nombre: 'Querétaro', etiqueta: [-100.1153, 20.6239], bounds: [-100.5958, 20.025, -99.0431, 21.6669] },
  { id: '23', nombre: 'Quintana Roo', etiqueta: [-88.3755, 19.4045], bounds: [-89.2966, 17.8945, -86.7299, 21.5716] },
  { id: '24', nombre: 'San Luis Potosí', etiqueta: [-100.6391, 22.476], bounds: [-102.296, 21.1604, -98.3365, 24.4915] },
  { id: '25', nombre: 'Sinaloa', etiqueta: [-107.782, 25.378], bounds: [-109.4437, 22.4677, -105.3922, 27.042] },
  { id: '26', nombre: 'Sonora', etiqueta: [-110.7116, 29.7751], bounds: [-115.053, 26.2974, -108.467, 32.4939] },
  { id: '27', nombre: 'Tabasco', etiqueta: [-92.6431, 17.9894], bounds: [-94.13, 17.251, -90.9875, 18.651] },
  { id: '28', nombre: 'Tamaulipas', etiqueta: [-98.5729, 24.2193], bounds: [-100.145, 22.2075, -97.145, 27.6791] },
  { id: '29', nombre: 'Tlaxcala', etiqueta: [-98.1673, 19.4277], bounds: [-98.706, 19.1051, -97.6257, 19.7223] },
  { id: '30', nombre: 'Veracruz', etiqueta: [-95.411, 18.2686], bounds: [-98.6761, 17.137, -93.6079, 22.4648] },
  { id: '31', nombre: 'Yucatán', etiqueta: [-88.9127, 20.7338], bounds: [-90.4045, 19.5512, -87.5331, 22.5801] },
  { id: '32', nombre: 'Zacatecas', etiqueta: [-103.0222, 23.2709], bounds: [-104.35, 21.0461, -100.7423, 25.1252] },
]

export const ENTIDAD_BY_ID = new Map(ENTIDADES.map((e) => [e.id, e]))
