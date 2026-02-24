import { useState, useCallback, useRef } from 'react';
import { shuffle } from '../lib/utils';
import { MATCH_PAIRS } from '../lib/constants';
import { useGameStore } from '../stores/game-store';
import type { MemoryCard } from '../types/game';

export function useMemoryGame() {
  const incrementMoves = useGameStore((s) => s.incrementMoves);
  const addMatch = useGameStore((s) => s.addMatch);

  const [cards, setCards] = useState<MemoryCard[]>(() => {
    const deck: MemoryCard[] = [];
    MATCH_PAIRS.forEach((pair, pairId) => {
      deck.push({ id: pairId * 2, emoji: pair.emoji, pairId, isFlipped: false, isMatched: false });
      deck.push({ id: pairId * 2 + 1, emoji: pair.emoji, pairId, isFlipped: false, isMatched: false });
    });
    return shuffle(deck);
  });

  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [latestMatchMessage, setLatestMatchMessage] = useState<string | null>(null);
  const [allMatched, setAllMatched] = useState(false);
  const lockRef = useRef(false);

  const flipCard = useCallback(
    (cardId: number) => {
      if (lockRef.current) return;

      const card = cards.find((c) => c.id === cardId);
      if (!card || card.isFlipped || card.isMatched) return;

      const newFlipped = [...flippedIds, cardId];

      setCards((prev) => prev.map((c) => (c.id === cardId ? { ...c, isFlipped: true } : c)));
      setFlippedIds(newFlipped);

      if (newFlipped.length === 2) {
        lockRef.current = true;
        incrementMoves();

        const [firstId, secondId] = newFlipped;
        const first = cards.find((c) => c.id === firstId)!;
        const second = cards.find((c) => c.id === secondId)!;

        if (first.pairId === second.pairId) {
          // Match found
          const matchMsg = MATCH_PAIRS[first.pairId].message;

          setTimeout(() => {
            setCards((prev) =>
              prev.map((c) => (c.pairId === first.pairId ? { ...c, isMatched: true } : c))
            );
            addMatch(first.pairId, matchMsg);
            setLatestMatchMessage(matchMsg);
            setFlippedIds([]);
            lockRef.current = false;

            // Check if all matched
            setCards((prev) => {
              const nowAllMatched = prev.every(
                (c) => c.isMatched || c.pairId === first.pairId
              );
              if (nowAllMatched) {
                setTimeout(() => setAllMatched(true), 1500);
              }
              return prev;
            });
          }, 600);

          // Clear match message after a while
          setTimeout(() => setLatestMatchMessage(null), 2500);
        } else {
          // No match — flip back
          setTimeout(() => {
            setCards((prev) =>
              prev.map((c) =>
                newFlipped.includes(c.id) ? { ...c, isFlipped: false } : c
              )
            );
            setFlippedIds([]);
            lockRef.current = false;
          }, 900);
        }
      }
    },
    [cards, flippedIds, incrementMoves, addMatch]
  );

  return { cards, flipCard, latestMatchMessage, allMatched };
}
