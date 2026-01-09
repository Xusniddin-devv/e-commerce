import { create } from "zustand";

interface ShoeModel {
  id: string;
  name: string;
  modelUrl: string;
  thumbnailUrl?: string;
  brand?: string;
  price?: number;
}

interface TryOnState {
  userImage: string | null;
  selectedShoe: ShoeModel | null;
  shoePosition: { x: number; y: number };
  shoeScale: number;
  shoeRotation: number;
}

interface UIState {
  isLoading: boolean;
  isMenuOpen: boolean;
  currentSection: string;
}

interface AppState extends TryOnState, UIState {
  // Try-on actions
  setUserImage: (image: string | null) => void;
  selectShoe: (shoe: ShoeModel | null) => void;
  updateShoePosition: (position: { x: number; y: number }) => void;
  updateShoeScale: (scale: number) => void;
  updateShoeRotation: (rotation: number) => void;
  resetTryOn: () => void;
  
  // UI actions
  setLoading: (loading: boolean) => void;
  toggleMenu: () => void;
  setCurrentSection: (section: string) => void;
}

const initialTryOnState: TryOnState = {
  userImage: null,
  selectedShoe: null,
  shoePosition: { x: 0.5, y: 0.7 },
  shoeScale: 1,
  shoeRotation: 0,
};

const initialUIState: UIState = {
  isLoading: false,
  isMenuOpen: false,
  currentSection: "hero",
};

export const useAppStore = create<AppState>((set) => ({
  ...initialTryOnState,
  ...initialUIState,
  
  // Try-on actions
  setUserImage: (image) => set({ userImage: image }),
  
  selectShoe: (shoe) => set({ selectedShoe: shoe }),
  
  updateShoePosition: (position) => set({ shoePosition: position }),
  
  updateShoeScale: (scale) => set({ shoeScale: scale }),
  
  updateShoeRotation: (rotation) => set({ shoeRotation: rotation }),
  
  resetTryOn: () => set(initialTryOnState),
  
  // UI actions
  setLoading: (loading) => set({ isLoading: loading }),
  
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  
  setCurrentSection: (section) => set({ currentSection: section }),
}));

// Export types for external use
export type { ShoeModel, TryOnState, UIState, AppState };
