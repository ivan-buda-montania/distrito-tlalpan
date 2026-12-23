import { describe, expect, it } from 'vitest'
import {
  canViewField,
  canRegisterFicha,
  canSuggestEdit,
  canReport,
  canModerate,
  canManageTaxonomy,
  canSeePendingLayer,
  resolveFichaLocation,
} from '@/lib/permissions'
import { TLALPAN } from '@/lib/municipio'
import type { Role } from '@/types/role'

const ALL_ROLES: Role[] = ['visitante', 'usuario', 'moderador', 'admin']

describe('canViewField', () => {
  it('publico es visible para todos los roles', () => {
    for (const role of ALL_ROLES) {
      expect(canViewField('publico', role)).toBe(true)
    }
  })

  it('registrados requiere cualquier rol distinto de visitante', () => {
    expect(canViewField('registrados', 'visitante')).toBe(false)
    expect(canViewField('registrados', 'usuario')).toBe(true)
    expect(canViewField('registrados', 'moderador')).toBe(true)
    expect(canViewField('registrados', 'admin')).toBe(true)
  })

  it('oculto solo es visible para moderador o admin', () => {
    expect(canViewField('oculto', 'visitante')).toBe(false)
    expect(canViewField('oculto', 'usuario')).toBe(false)
    expect(canViewField('oculto', 'moderador')).toBe(true)
    expect(canViewField('oculto', 'admin')).toBe(true)
  })
})

describe('acciones por rol', () => {
  it('registrar/sugerir/reportar requieren rol distinto de visitante', () => {
    for (const check of [canRegisterFicha, canSuggestEdit, canReport]) {
      expect(check('visitante')).toBe(false)
      expect(check('usuario')).toBe(true)
      expect(check('moderador')).toBe(true)
      expect(check('admin')).toBe(true)
    }
  })

  it('moderar y ver la capa de pendientes solo aplica a moderador/admin', () => {
    for (const check of [canModerate, canSeePendingLayer]) {
      expect(check('visitante')).toBe(false)
      expect(check('usuario')).toBe(false)
      expect(check('moderador')).toBe(true)
      expect(check('admin')).toBe(true)
    }
  })

  it('gestionar taxonomía es exclusivo de admin', () => {
    expect(canManageTaxonomy('visitante')).toBe(false)
    expect(canManageTaxonomy('usuario')).toBe(false)
    expect(canManageTaxonomy('moderador')).toBe(false)
    expect(canManageTaxonomy('admin')).toBe(true)
  })
})

describe('resolveFichaLocation', () => {
  const fichaExacta = { id: 'TLP-0001', lon: -99.1666, lat: 19.2894, colonia: 'Tlalpan Centro', municipio: TLALPAN }
  const fichaAprox = {
    id: 'TLP-0017',
    lon: -99.1625,
    lat: 19.2947,
    colonia: 'Tlalpan Centro',
    municipio: TLALPAN,
    aprox: true,
  }

  it('una ficha sin aprox siempre devuelve el punto exacto, para cualquier rol', () => {
    for (const role of ALL_ROLES) {
      const loc = resolveFichaLocation(fichaExacta, role)
      expect(loc).toEqual({ lon: fichaExacta.lon, lat: fichaExacta.lat, isExact: true })
    }
  })

  it('una ficha aprox devuelve el punto exacto para roles que ven "registrados"', () => {
    for (const role of ['usuario', 'moderador', 'admin'] as Role[]) {
      const loc = resolveFichaLocation(fichaAprox, role)
      expect(loc).toEqual({ lon: fichaAprox.lon, lat: fichaAprox.lat, isExact: true })
    }
  })

  it('una ficha aprox difumina la coordenada para visitante', () => {
    const loc = resolveFichaLocation(fichaAprox, 'visitante')
    expect(loc.isExact).toBe(false)
    expect(loc.lon).not.toBeCloseTo(fichaAprox.lon, 5)
    expect(loc.lat).not.toBeCloseTo(fichaAprox.lat, 5)
    // el desplazamiento debe mantenerse cerca de la colonia (radio ~400m)
    expect(Math.abs(loc.lon - fichaAprox.lon)).toBeLessThan(0.01)
    expect(Math.abs(loc.lat - fichaAprox.lat)).toBeLessThan(0.01)
  })

  it('el difuminado es determinístico para el mismo id de ficha', () => {
    const a = resolveFichaLocation(fichaAprox, 'visitante')
    const b = resolveFichaLocation(fichaAprox, 'visitante')
    expect(a).toEqual(b)
  })

  it('fuera del catálogo de colonias no se puede deducir el punto real', () => {
    const oaxaca = { clave: '20067', nombre: 'Oaxaca de Juárez', entidad: 'Oaxaca' }
    // Mismo nombre que una colonia de Tlalpan: no debe mandarla a Tlalpan.
    const ficha = { ...fichaAprox, lon: -96.7213, lat: 17.0612, colonia: 'Isidro Fabela', municipio: oaxaca }
    const loc = resolveFichaLocation(ficha, 'visitante')
    expect(loc).toEqual({ lon: -96.72, lat: 17.06, isExact: false })
    // Un vecino cercano se publica en el mismo punto: el dato exacto se perdió.
    expect(resolveFichaLocation({ ...ficha, id: 'TLP-0099', lon: -96.7189 }, 'visitante')).toEqual(loc)
  })
})
