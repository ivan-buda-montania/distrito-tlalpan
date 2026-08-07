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
- **Tailwind CSS v4 + shadcn/ui**, con tema claro/oscuro ("Basalto y Tezontle")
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

Contraseña de acceso a la demo: `Tlalpan2026!` (visible también en la propia pantalla de
acceso). El selector de rol en la barra superior permite previsualizar la app como
Visitante, Usuario registrado, Moderador o Administrador.

## Estructura

```
src/
  app/            router + providers (tema, toasts)
  routes/         AppLayout, guards de autenticación/rol
  features/       una carpeta por vista/flujo (auth, map, directory, moderation, data, wizard)
  shared/         componentes y primitivas de formulario reutilizados entre features
  store/          slices de Zustand compartidos por ≥2 features
  lib/            permissions.ts (RBAC/visibilidad centralizado), ids.ts, utils.ts
  services/       lógica de flujo (moderación, envío de fichas, exportación)
  data/seed/      dataset simulado (26 fichas + pendientes/ediciones/reportes)
  types/          tipos de dominio (Ficha, Rol, taxonomía, moderación)
  map/            constantes de estilo/centro/límites del mapa
```

## Datos y privacidad

Los datos son simulados. Las reglas de visibilidad (`lib/permissions.ts`) son la única
fuente de verdad sobre qué ve cada rol — el marcador del mapa, el panel de ficha y las
descargas de datos abiertos (CSV/GeoJSON) usan la misma función `resolveFichaLocation` para
decidir si mostrar la coordenada exacta o el centro aproximado de la colonia.
# distrito-tlalpan
