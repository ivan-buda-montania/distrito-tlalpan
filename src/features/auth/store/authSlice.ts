import type { StateCreator } from 'zustand'
import type { AppState } from '@/store'
import type { Role } from '@/types/role'

export interface AuthSlice {
  role: Role
  displayName: string
  setRole: (role: Role) => void
}

export const createAuthSlice: StateCreator<AppState, [], [], AuthSlice> = (set) => ({
  role: 'usuario',
  displayName: 'Tú',

  setRole: (role) => set({ role }),
})
