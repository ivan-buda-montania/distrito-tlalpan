#!/usr/bin/env python3
"""Convierte el CSV del DENUE (INEGI) en los archivos que usa el mapa.

    python3 -I scripts/importar-denue.py denue_48_claves_culturales_2026_11.csv

Escribe:
  public/datos/lugares/{entidad}.json   lugares de cada entidad (se bajan al abrirla)
  public/datos/conteos.json             {municipio: {clase: n}} para contar sin bajar lugares
  src/data/denue-totales.json           {clase: n} para la portada

A qué actividad y tipo pertenece cada clase se decide en src/data/clases.ts.
"""
import collections, csv, json, pathlib, re, sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
MENORES = {'a', 'al', 'con', 'de', 'del', 'e', 'el', 'en', 'la', 'las', 'los', 'para', 'por', 'y'}
SIGLAS = {'AC', 'AM', 'BUAP', 'CDMX', 'CECUT', 'CONALEP', 'CV', 'DIF', 'DJ', 'FM', 'IAP', 'IMSS', 'INAH', 'INBA',
          'INBAL', 'ISSSTE', 'IPN', 'SA', 'SAS', 'SC', 'SEP', 'SNTE', 'TV', 'UABC', 'UANL', 'UNAM', 'UAEM', 'UV',
          'II', 'III', 'IV', 'VI', 'VII', 'VIII', 'IX', 'XI', 'XII', 'XX', 'XXI'}


def legible(texto):
    """El DENUE viene en MAYÚSCULAS: 'CASA DE LA CULTURA' -> 'Casa de la Cultura'."""
    def palabra(m):
        p, inicio = m.group(0), m.start() == 0
        if p in SIGLAS or (len(p) > 1 and not re.search('[AEIOUÁÉÍÓÚÜY]', p)):
            return p
        return p.lower() if p.lower() in MENORES and not inicio else p[0] + p[1:].lower()
    return re.sub(r"[^\W\d_]+", palabra, ' '.join(texto.split()))


def direccion(r):
    if r['NOM_VIAL'] in ('', 'NINGUNO'):
        return ''
    tipo = '' if r['TIPO_VIAL'].startswith('OTRO') else r['TIPO_VIAL'] + ' '
    numero = '' if r['NUMERO_EXT'] in ('', '0') else r['NUMERO_EXT']
    letra = '' if r['LETRA_EXT'] in ('', 'SN') else r['LETRA_EXT']
    return f"{legible(tipo + r['NOM_VIAL'])} {' '.join(x for x in (numero, letra) if x) or 's/n'}"


def guardar(ruta, datos):
    ruta.parent.mkdir(parents=True, exist_ok=True)
    ruta.write_text(json.dumps(datos, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')


def main(origen):
    with open(origen, encoding='utf-8-sig', newline='') as f:
        filas = list(csv.DictReader(f))
    estados = collections.defaultdict(lambda: {'municipios': {}, 'lugares': []})
    conteos = collections.defaultdict(collections.Counter)
    for r in sorted(filas, key=lambda r: int(r['ID'])):
        clave = r['CVE_ENT'] + r['CVE_MUN']
        conteos[clave][r['CODIGO_ACT']] += 1
        e = estados[r['CVE_ENT']]
        e['municipios'][clave] = r['MUNICIPIO']
        # El orden de las columnas lo lee src/services/lugaresService.ts.
        fila = [int(r['ID']), legible(r['NOM_ESTAB']), r['CODIGO_ACT'], clave,
                round(float(r['LONGITUD']), 5), round(float(r['LATITUD']), 5),
                legible(r['NOMB_ASENT']), direccion(r), r['COD_POSTAL'], r['LOCALIDAD'], legible(r['RAZ_SOCIAL']),
                r['PER_OCU'], r['FECHA_ALTA'], r['TELEFONO'], r['CORREOELEC'].lower(), r['WWW'].lower()]
        while fila[-1] == '':
            fila.pop()
        e['lugares'].append(fila)
    for ent, e in estados.items():
        guardar(RAIZ / f'public/datos/lugares/{ent}.json', e)
    guardar(RAIZ / 'public/datos/conteos.json', {k: conteos[k] for k in sorted(conteos)})
    guardar(RAIZ / 'src/data/denue-totales.json', dict(sorted(collections.Counter(r['CODIGO_ACT'] for r in filas).items())))
    print(f'{len(filas)} lugares, {len(conteos)} municipios, {len(estados)} entidades')


if __name__ == '__main__':
    main(sys.argv[1])
