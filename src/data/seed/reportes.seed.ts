import type { Reporte } from '@/types/moderation'

export const REPORTES: Reporte[] = [
  {
    id: 'RP-042',
    fichaId: 'TLP-0005',
    tipo: 'Dato erróneo',
    quien: 'Usuario registrado',
    fecha: '2026-05-01',
    nota: 'El teléfono ya no corresponde a la oficina de visitas.',
    estado: 'abierto',
  },
]
