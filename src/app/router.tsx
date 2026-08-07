import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { RequireAuth } from '@/routes/RequireAuth'
import { RequireRole } from '@/routes/RequireRole'
import { AppLayout } from '@/routes/AppLayout'
import { LoginScreen } from '@/features/auth/LoginScreen'
import { RouteFallback } from '@/shared/components/RouteFallback'

// Cada vista se divide en su propio chunk — MapView y el asistente de
// registro arrastran react-map-gl/maplibre-gl (~1 MB), que así solo se
// descarga cuando realmente se visita el mapa o se abre el asistente.
const MapView = lazy(() => import('@/features/map/MapView').then((m) => ({ default: m.MapView })))
const DirectoryView = lazy(() =>
  import('@/features/directory/DirectoryView').then((m) => ({ default: m.DirectoryView })),
)
const ModerationView = lazy(() =>
  import('@/features/moderation/ModerationView').then((m) => ({ default: m.ModerationView })),
)
const DataApiView = lazy(() =>
  import('@/features/data/DataApiView').then((m) => ({ default: m.DataApiView })),
)

function withSuspense(node: ReactNode) {
  return <Suspense fallback={<RouteFallback />}>{node}</Suspense>
}

export const router = createBrowserRouter([
  { path: '/login', element: <LoginScreen /> },
  {
    path: '/',
    element: <RequireAuth />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { index: true, element: <Navigate to="/mapa" replace /> },
          { path: 'mapa', element: withSuspense(<MapView />) },
          { path: 'directorio', element: withSuspense(<DirectoryView />) },
          {
            path: 'moderacion',
            element: withSuspense(
              <RequireRole
                roles={['moderador', 'admin']}
                titulo="Sección editorial"
                descripcion="La moderación de registros está reservada a moderadores y administradores. Cambia de rol desde el chip de la esquina superior para explorar esta sección."
              >
                <ModerationView />
              </RequireRole>,
            ),
          },
          { path: 'datos', element: withSuspense(<DataApiView />) },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
