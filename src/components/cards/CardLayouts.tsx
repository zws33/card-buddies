import Card, { type CardState } from './Card';
import type { CardRank, CardSuit } from '../../lib/cards';

export interface CardView {
  rank: CardRank | 'JOKER';
  suit?: CardSuit;
  state?: Partial<CardState>;
}

export interface FannedHandProps {
  cards: ReadonlyArray<CardView>;
}

export function FannedHand({ cards }: FannedHandProps) {
  const total: number = cards.length;
  return (
    // The component publishes each card's place in the fan; CSS turns that into pixels
    // using a step sized against the container, so the fan reflows without hydrating.
    <div class="cb-layout cb-layout--fan" aria-label="Fanned hand" style={`--cb-fan-n:${total}`}>
      {cards.map((card, index) => {
        const seat: number = index - (total - 1) / 2;
        const pivot: number = total <= 1 ? 0 : index / (total - 1) - 0.5;

        return (
          <div
            key={`${card.rank}-${card.suit ?? 'joker'}-${index}`}
            class="cb-layout__fan-item"
            style={`--cb-fan-seat:${seat};--cb-fan-pivot:${pivot};--cb-fan-lift:${Math.abs(pivot)}`}
          >
            <Card rank={card.rank} suit={card.suit} state={card.state} />
          </div>
        );
      })}
    </div>
  );
}

export interface TrickLayoutProps {
  north?: CardView;
  east?: CardView;
  south?: CardView;
  west?: CardView;
}

const seatClass: Readonly<Record<'north' | 'east' | 'south' | 'west', string>> = {
  north: 'cb-layout__seat--north',
  east: 'cb-layout__seat--east',
  south: 'cb-layout__seat--south',
  west: 'cb-layout__seat--west',
};

export function TrickLayout({ north, east, south, west }: TrickLayoutProps) {
  const seats: ReadonlyArray<['north' | 'east' | 'south' | 'west', CardView | undefined]> = [
    ['north', north],
    ['east', east],
    ['south', south],
    ['west', west],
  ];

  return (
    <div class="cb-layout cb-layout--trick" aria-label="Trick layout by seat">
      {seats.map(([seat, card]) =>
        card ? (
          <div key={seat} class={`cb-layout__seat ${seatClass[seat]}`}>
            <Card rank={card.rank} suit={card.suit} state={card.state} />
            <div class="cb-layout__seat-label">{seat}</div>
          </div>
        ) : null,
      )}
    </div>
  );
}

export interface MeldRowProps {
  cards: ReadonlyArray<CardView>;
}

export function MeldRow({ cards }: MeldRowProps) {
  return (
    <div class="cb-layout cb-layout--meld" aria-label="Meld row">
      {cards.map((card, index) => (
        <Card key={`${card.rank}-${card.suit ?? 'joker'}-${index}`} rank={card.rank} suit={card.suit} state={card.state} />
      ))}
    </div>
  );
}

export interface PilesLayoutProps {
  drawPileTop: CardView;
  drawCount?: number;
  discardPile: ReadonlyArray<CardView>;
}

export function PilesLayout({ drawPileTop, drawCount, discardPile }: PilesLayoutProps) {
  return (
    <div class="cb-layout cb-layout--piles" aria-label="Draw and discard piles">
      <div class="cb-layout__pile">
        <Card rank={drawPileTop.rank} suit={drawPileTop.suit} state={drawPileTop.state} />
        {typeof drawCount === 'number' && <span class="cb-layout__pile-badge">{drawCount}</span>}
        <div class="cb-layout__pile-label">Draw</div>
      </div>

      <div class="cb-layout__pile cb-layout__pile--discard">
        {discardPile.map((card, index) => (
          <div
            key={`${card.rank}-${card.suit ?? 'joker'}-${index}`}
            class="cb-layout__pile-card"
            style={{ transform: `translate(${index * 4}px, ${index * 2}px)` }}
          >
            <Card rank={card.rank} suit={card.suit} state={card.state} />
          </div>
        ))}
        <div class="cb-layout__pile-label">Discard</div>
      </div>
    </div>
  );
}

export interface CommunityBoardProps {
  cards: ReadonlyArray<CardView>;
}

export function CommunityBoard({ cards }: CommunityBoardProps) {
  return (
    <div class="cb-layout cb-layout--community" aria-label="Community board">
      {cards.map((card, index) => (
        <Card key={`${card.rank}-${card.suit ?? 'joker'}-${index}`} rank={card.rank} suit={card.suit} state={card.state} />
      ))}
    </div>
  );
}
