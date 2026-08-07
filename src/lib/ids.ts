/** Formatea un número de secuencia como ID de ficha (`TLP-0030`). */
export function formatFichaId(seq: number): string {
  return `TLP-${String(seq).padStart(4, '0')}`
}

/**
 * Contador inicial derivado del máximo ID semilla existente + 1 — no de
 * `array.length`, que colisiona en cuanto se borra un registro.
 */
export function nextSeqFromExisting(ids: string[]): number {
  const max = ids.reduce((acc, id) => {
    const n = Number(id.split('-')[1])
    return Number.isFinite(n) ? Math.max(acc, n) : acc
  }, 0)
  return max + 1
}

/**
 * IDs de ediciones/reportes: internos, nunca citados por humanos, así que
 * `crypto.randomUUID()` (seguro ante borrados) importa más que legibilidad.
 */
export function newInternalId(): string {
  return crypto.randomUUID()
}
