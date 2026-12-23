export const PASOS = ['¿Qué es?', 'Cuéntanos más', 'Unos detalles', '¿Dónde está?']

/** Valores que se guardan: no cambiarlos, las fichas existentes los usan. */
export const INGRESOS_OPCIONES = [
  'Menos de 500 mil MXN',
  '500 mil – 1 M MXN',
  '1–5 M MXN',
  'Más de 5 M MXN',
  'Prefiere no decirlo',
]

/** Cómo se lee cada valor de `INGRESOS_OPCIONES` en el formulario. */
export const INGRESOS_LABEL: Record<string, string> = {
  'Menos de 500 mil MXN': 'Menos de 500 mil pesos',
  '500 mil – 1 M MXN': 'De 500 mil a 1 millón de pesos',
  '1–5 M MXN': 'De 1 a 5 millones de pesos',
  'Más de 5 M MXN': 'Más de 5 millones de pesos',
  'Prefiere no decirlo': 'Prefiero no decirlo',
}
