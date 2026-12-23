import { lazy, Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { TopNav } from '@/shared/components/TopNav'
import { RoleSwitcherModal } from '@/features/auth/RoleSwitcherModal'
import { SuggestEditModal } from '@/shared/components/SuggestEditModal'
import { ReportModal } from '@/shared/components/ReportModal'

// Arrastra react-map-gl/maplibre-gl (MiniMapPicker) — se difiere hasta que
// alguien realmente abre el asistente de registro.
const RegisterWizardModal = lazy(() =>
  import('@/features/wizard/RegisterWizardModal').then((m) => ({ default: m.RegisterWizardModal })),
)

export function AppLayout() {
  return (
    <div className="relative flex h-svh flex-col overflow-hidden bg-background">
      <TopNav />
      <div className="relative flex min-h-0 flex-1">
        <Outlet />
      </div>
      <RoleSwitcherModal />
      <SuggestEditModal />
      <ReportModal />
      <Suspense fallback={null}>
        <RegisterWizardModal />
      </Suspense>
    </div>
  )
}
