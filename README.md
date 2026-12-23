# Cartografía Creativa — Distrito Tlalpan

Aplicación web del mapa digital participativo de ecosistemas creativos del Distrito Tlalpan
(Ciudad de México): espacios, colectivos, creadores, instituciones e iniciativas culturales,
con control de acceso por rol, mapa real de CDMX, directorio, cola de moderación y descarga
de datos abiertos.

Migrada desde un prototipo HTML/JS de un solo archivo (`legacy/mapa-participativo-tlalpan.html`,
conservado como referencia) a una aplicación React modular. Ver
`.claude/plans/staged-waddling-gosling.md` (o el historial de la conversación que hizo la
migración) para el contexto y las decisiones de arquitectura.

## Stack

- **Vite + React 19 + TypeScript**, ruteo con React Router (rutas con `lazy()` por vista)
- **MapLibre GL JS** (`react-map-gl/maplibre`) con teselas de [OpenFreeMap](https://openfreemap.org)
  (sin API key) y clustering nativo
- **Tailwind CSS v4 + shadcn/ui**, solo en modo claro ("Basalto y Tezontle")
- **Zustand** para estado global, dividido en slices (`auth`, `ui`, `data`, `map`, `filters`, `wizard`)
- **Vitest** para pruebas unitarias

## Desarrollo

```bash
npm install
npm run dev       # servidor de desarrollo
npm run build     # type-check + build de producción
npm run lint      # oxlint
npm run test      # vitest (una corrida)
npm run test:watch
```

La demo abre en la portada (`/`), sin inicio de sesión: una tarjeta por comunidad temática que
lleva al mapa ya filtrado. El mapa (`/mapa`) tiene tres niveles: México → entidad
federativa → municipio (alcaldía en la Ciudad de México) → lugares por actividad. La selección
vive en la URL con la clave INEGI: `/mapa?actividad=musica&zona=09012` (`zona=09` es la entidad).

`/directorio`, `/moderacion` y `/datos` siguen funcionando pero no tienen botón: se entra
escribiendo la ruta. El selector de rol (Visitante, Usuario registrado, Moderador,
Administrador) solo aparece en esas tres secciones.

Los nombres sencillos que ve el público están en `nombreFacil`
(`src/data/seed/comunidades.ts` y `categorias.ts`); `nombre` conserva el término oficial. Las
fotos de la portada están en `public/actividades/*.webp`. Tienen licencia CC BY o CC BY-SA: al
cambiar una, actualiza también su `credito` en `comunidades.ts`, que se muestra en la portada.

## Estructura

```
src/
  app/            router + providers (toasts)
  routes/         AppLayout, guard de rol
  features/       una carpeta por vista/flujo (home, auth, map, directory, moderation, data, wizard)
  shared/         componentes y primitivas de formulario reutilizados entre features
  store/          slices de Zustand compartidos por ≥2 features
  lib/            permissions.ts (RBAC/visibilidad centralizado), ids.ts, utils.ts
  services/       lógica de flujo (moderación, envío de fichas, exportación)
  data/           taxonomía, clases del DENUE (clases.ts) y catálogos
  test/fixtures/  fichas simuladas de la demo original, solo para las pruebas
  types/          tipos de dominio (Ficha, Rol, taxonomía, moderación)
  map/            constantes de estilo/centro/límites del mapa
```

## Datos y privacidad

Límites (`public/geo/`): INEGI, Marco Geoestadístico, diciembre de 2025, del servicio
`gaia.inegi.org.mx/wscatgeo/v2/geo/` (`mgee/` entidades, `mgem/{entidad}` municipios),
simplificados con mapshaper. Los municipios de cada entidad se descargan solo al abrirla.

Lugares (`public/datos/`): 56,605 registros del DENUE del INEGI, edición de noviembre de 2026,
con las 48 clases de actividad cultural seleccionadas. La portada y el mapa del país usan
conteos; los lugares de cada entidad se descargan al abrirla, y los de todo México solo para
buscar por nombre sin entidad elegida o al entrar a `/directorio` y `/datos`. Para cargar otra
edición:

```bash
python3 -I scripts/importar-denue.py ruta/al/denue.csv
```

`src/data/clases.ts` decide en qué actividad y tipo aparece cada clase; es un criterio de este
proyecto, no del INEGI. El DENUE no trae descripción, año de inicio, ingresos ni forma de
trabajo, así que esas fichas no los muestran. Los registros enviados desde el formulario viven
en memoria: se pierden al recargar.

Las reglas de visibilidad (`lib/permissions.ts`) son la única
fuente de verdad sobre qué ve cada rol — el marcador del mapa, el panel de ficha y las
descargas de datos abiertos (CSV/GeoJSON) usan la misma función `resolveFichaLocation` para
decidir si mostrar la coordenada exacta o el centro aproximado de la colonia.
# distrito-tlalpan
