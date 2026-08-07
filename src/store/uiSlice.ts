import type { StateCreator } from 'zustand'
import type { AppState } from '@/store'

export type Theme = 'light' | 'dark' | 'system'
export type ModalKind = 'suggestEdit' | 'report' | 'roleSwitcher' | 'wizard'

export interface OpenModal {
  kind: ModalKind
  fichaId?: string
}

export interface UiSlice {
  theme: Theme
  openModalState: OpenModal | null
  setTheme: (theme: Theme) => void
  openModal: (kind: ModalKind, fichaId?: string) => void
  closeModal: () => void
}

export const createUiSlice: StateCreator<AppState, [], [], UiSlice> = (set) => ({
  theme: 'system',
  openModalState: null,

  setTheme: (theme) => set({ theme }),
  openModal: (kind, fichaId) => set({ openModalState: { kind, fichaId } }),
  closeModal: () => set({ openModalState: null }),
})
