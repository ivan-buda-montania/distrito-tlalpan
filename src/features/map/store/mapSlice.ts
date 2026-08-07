import type { StateCreator } from 'zustand'
import type { AppState } from '@/store'
import { TLALPAN_CENTER, TLALPAN_DEFAULT_ZOOM } from '@/map/style'

export interface MapViewState {
  longitude: number
  latitude: number
  zoom: number
}

export type PanelTab = 'ficha' | 'vinculos' | 'historial'

export interface FlyToRequest {
  longitude: number
  latitude: number
  zoom: number
  /** Se incrementa en cada solicitud para que MapCanvas detecte peticiones repetidas al mismo punto. */
  token: number
}

export interface MapSlice {
  viewState: MapViewState
  selectedFichaId: string | null
  panelTab: PanelTab
  flyToRequest: FlyToRequest | null

  setViewState: (viewState: MapViewState) => void
  flyTo: (longitude: number, latitude: number, zoom?: number) => void
  openFicha: (id: string) => void
  closeFicha: () => void
  setPanelTab: (tab: PanelTab) => void
}

export const createMapSlice: StateCreator<AppState, [], [], MapSlice> = (set, get) => ({
  viewState: {
    longitude: TLALPAN_CENTER[0],
    latitude: TLALPAN_CENTER[1],
    zoom: TLALPAN_DEFAULT_ZOOM,
  },
  selectedFichaId: null,
  panelTab: 'ficha',
  flyToRequest: null,

  setViewState: (viewState) => set({ viewState }),

  flyTo: (longitude, latitude, zoom = 15) => {
    const token = (get().flyToRequest?.token ?? 0) + 1
    set({ flyToRequest: { longitude, latitude, zoom, token } })
  },

  openFicha: (id) => set({ selectedFichaId: id, panelTab: 'ficha' }),
  closeFicha: () => set({ selectedFichaId: null }),
  setPanelTab: (tab) => set({ panelTab: tab }),
})
