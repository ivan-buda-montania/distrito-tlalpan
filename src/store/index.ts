import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createAuthSlice, type AuthSlice } from '@/features/auth/store/authSlice'
import { createUiSlice, type UiSlice } from '@/store/uiSlice'
import { createDataSlice, type DataSlice } from '@/store/dataSlice'
import { createMapSlice, type MapSlice } from '@/features/map/store/mapSlice'
import { createFiltersSlice, type FiltersSlice } from '@/store/filtersSlice'
import { createWizardSlice, type WizardSlice } from '@/features/wizard/store/wizardSlice'

export type AppState = AuthSlice & UiSlice & DataSlice & MapSlice & FiltersSlice & WizardSlice

export const useAppStore = create<AppState>()(
  persist(
    (...a) => ({
      ...createAuthSlice(...a),
      ...createUiSlice(...a),
      ...createDataSlice(...a),
      ...createMapSlice(...a),
      ...createFiltersSlice(...a),
      ...createWizardSlice(...a),
    }),
    {
      name: 'tlalpan-app-storage',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        role: state.role,
        displayName: state.displayName,
        theme: state.theme,
      }),
    },
  ),
)
