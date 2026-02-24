export type GameScene = 'intro' | 'loveMe' | 'memoryGame' | 'rateMe' | 'finale';

export interface MemoryCard {
  id: number;
  emoji: string;
  pairId: number;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface MatchPair {
  emoji: string;
  message: string;
}
