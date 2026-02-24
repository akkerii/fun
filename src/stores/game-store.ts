import { create } from 'zustand';
import type { GameScene } from '../types/game';

interface GameState {
  scene: GameScene;
  transitioning: boolean;
  moves: number;
  matchedPairIds: number[];
  matchMessages: string[];

  setScene: (scene: GameScene) => void;
  setTransitioning: (t: boolean) => void;
  incrementMoves: () => void;
  addMatch: (pairId: number, message: string) => void;
}

export const useGameStore = create<GameState>((set) => ({
  scene: 'intro',
  transitioning: false,
  moves: 0,
  matchedPairIds: [],
  matchMessages: [],

  setScene: (scene) => set({ scene }),
  setTransitioning: (transitioning) => set({ transitioning }),
  incrementMoves: () => set((s) => ({ moves: s.moves + 1 })),
  addMatch: (pairId, message) =>
    set((s) => ({
      matchedPairIds: [...s.matchedPairIds, pairId],
      matchMessages: [...s.matchMessages, message],
    })),
}));
