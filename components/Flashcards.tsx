"use client";
import { useState } from "react";

/** Tap the card to flip it; Previous and Next move through the deck. */
export function Flashcards({ cards }: { cards: { front: string; back: string }[] }) {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = cards[i];
  const go = (d: number) => {
    setI((i + d + cards.length) % cards.length);
    setFlipped(false);
  };
  return (
    <section aria-labelledby="cards-h" className="mb-3">
      <div className="mb-2 flex items-center justify-between">
        <h2 id="cards-h" className="label">
          Flashcards
        </h2>
        <p className="font-mono text-[12px] text-muted" aria-live="polite">
          Card {i + 1} of {cards.length}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setFlipped(!flipped)}
        aria-label={`${flipped ? "Answer" : "Question"}: ${flipped ? card.back : card.front}. Tap to flip.`}
        className="flip block w-full text-left"
        data-flipped={flipped}
      >
        <span className="flip-inner">
          <span className="flip-face bg-soft text-ink" aria-hidden="true">
            <span className="label block">Question</span>
            <span className="display mt-2 block text-[24px] !leading-tight">{card.front}</span>
            <span className="hand mt-3 block text-[20px] text-muted">tap to flip</span>
          </span>
          <span className="flip-face flip-back bg-accent text-accent-ink" aria-hidden="true">
            <span className="label block !text-accent-ink opacity-90">Answer</span>
            <span className="display mt-2 block text-[22px] !leading-tight">{card.back}</span>
            <span className="hand mt-3 block text-[20px] opacity-90">tap to flip back</span>
          </span>
        </span>
      </button>
      <div className="mt-2 flex gap-2">
        <button type="button" onClick={() => go(-1)} className="btn-secondary flex-1">
          Previous
        </button>
        <button type="button" onClick={() => go(1)} className="btn-secondary flex-1">
          Next
        </button>
      </div>
    </section>
  );
}
