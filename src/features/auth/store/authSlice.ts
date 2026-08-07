import type { StateCreator } from 'zustand'
import type { AppState } from '@/store'
import type { Role } from '@/types/role'

// Contraseña de demostración — no hay backend real de autenticación en esta fase.
const DEMO_PASSWORD = 'Tlalpan2026!'

export interface AuthSlice {
  isAuthenticated: boolean
  role: Role
  displayName: string
  loginWithPassword: (password: string) => boolean
  loginWithGoogleMock: () => void
  logout: () => void
  setRole: (role: Role) => void
}

export const createAuthSlice: StateCreator<AppState, [], [], AuthSlice> = (set) => ({
  isAuthenticated: false,
  role: 'usuario',
  displayName: 'Tú',

  loginWithPassword: (password) => {
    const ok = password === DEMO_PASSWORD
    if (ok) set({ isAuthenticated: true })
    return ok
  },

  loginWithGoogleMock: () => {
    set({ isAuthenticated: true, displayName: 'Cuenta de Google (demo)' })
  },

  logout: () => set({ isAuthenticated: false }),

  setRole: (role) => set({ role }),
})

export { DEMO_PASSWORD }
