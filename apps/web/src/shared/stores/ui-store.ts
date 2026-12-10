import { create } from 'zustand';

export interface UiState {
  sidebarOpened: boolean;
  activeModal: string | null;
  openSidebar: () => void;
  closeSidebar: () => void;
  toggleSidebar: () => void;
  openModal: (modal: string) => void;
  closeModal: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  sidebarOpened: false,
  activeModal: null,
  openSidebar: () => set({ sidebarOpened: true }),
  closeSidebar: () => set({ sidebarOpened: false }),
  toggleSidebar: () => set((state) => ({ sidebarOpened: !state.sidebarOpened })),
  openModal: (modal) => set({ activeModal: modal }),
  closeModal: () => set({ activeModal: null }),
}));
