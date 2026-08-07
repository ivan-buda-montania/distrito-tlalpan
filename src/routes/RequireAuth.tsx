import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAppStore } from '@/store'

export function RequireAuth() {
  const isAuthenticated = useAppStore((s) => s.isAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
