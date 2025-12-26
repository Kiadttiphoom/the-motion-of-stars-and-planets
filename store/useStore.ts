import { create } from 'zustand';

interface AppState {
    focusedPlanet: string | null;
    setFocusedPlanet: (planet: string | null) => void;
}

export const useStore = create<AppState>((set) => ({
    focusedPlanet: null,
    setFocusedPlanet: (planet) => set({ focusedPlanet: planet }),
}));
