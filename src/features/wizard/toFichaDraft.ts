import { TLALPAN } from '@/lib/municipio'
import type { FichaDraft } from '@/types/ficha'
import type { WizardDraft } from '@/features/wizard/store/wizardSlice'

/** Convierte el borrador del formulario (todo texto/controlado) al `FichaDraft` canónico que consume `fichasService.submitFicha`. */
export function toFichaDraft(w: WizardDraft): FichaDraft {
  const anioNum = Number(w.anio)

  return {
    nombre: w.nombre.trim() || 'Sin especificar',
    categoria: w.categoria ?? 'creador',
    formalidad: w.formalidad ?? 'emergente',
    lon: w.lon,
    lat: w.lat,
    colonia: w.colonia.trim(),
    municipio: w.municipio ?? TLALPAN,
    disciplinas: w.disciplinas
      .split(',')
      .map((d) => d.trim())
      .filter(Boolean),
    obra: w.obra.trim() || 'Sin especificar',
    descripcion: w.descripcion.trim(),
    anio: Number.isFinite(anioNum) && anioNum > 0 ? anioNum : new Date().getFullYear(),
    ingresos: w.ingresos || 'Prefiere no decirlo',
    comunidades: [...w.comunidades],
    contacto: {
      correo: w.correo.trim() || undefined,
      telefono: w.telefono.trim() || undefined,
      web: w.web.trim() || undefined,
      visibilidad: w.visibilidadContacto,
    },
    especificos: w.especificos,
    necesidades: [],
    vinculos: [],
    aprox: w.precisionMode === 'colonia',
  }
}
