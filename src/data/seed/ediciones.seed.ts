import type { Edicion } from '@/types/moderation'

export const EDICIONES: Edicion[] = [
  {
    id: 'ED-114',
    fichaId: 'TLP-0006',
    campo: 'Aforo',
    antes: '60 personas',
    ahora: '75 personas',
    quien: 'Ana Lucía Prado',
    fecha: '2026-05-03',
    nota: 'Se amplió la grada del foro en abril.',
  },
  {
    id: 'ED-115',
    fichaId: 'TLP-0013',
    campo: 'Horario',
    antes: 'Lun a vie, 14:00–19:00',
    ahora: 'Lun a sáb, 12:00–19:00',
    quien: 'Vecina de Parres',
    fecha: '2026-05-04',
    nota: 'Ahora abre también los sábados.',
  },
  {
    id: 'ED-116',
    fichaId: 'TLP-0010',
    campo: 'Necesidades',
    antes: 'Busca: permisos de uso de vía',
    ahora: 'Busca: permisos de uso de vía; Busca: sanitarios portátiles',
    quien: 'Asamblea del tianguis',
    fecha: '2026-05-05',
    nota: 'Acordado en asamblea del 1 de mayo.',
  },
]
