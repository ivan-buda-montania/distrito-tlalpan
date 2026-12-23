import type { StateCreator } from 'zustand'
import type { AppState } from '@/store'

export type ModalKind = 'suggestEdit' | 'report' | 'roleSwitcher' | 'wizard'

export interface OpenModal {
  kind: ModalKind
  fichaId?: string
}

export interface UiSlice {
  openModalState: OpenModal | null
  openModal: (kind: ModalKind, fichaId?: string) => void
  closeModal: () => void
}

export const createUiSlice: StateCreator<AppState, [], [], UiSlice> = (set) => ({
  openModalState: null,

  openModal: (kind, fichaId) => set({ openModalState: { kind, fichaId } }),
  closeModal: () => set({ openModalState: null }),
})
