import { cardToA11yLabel, type CardRank, type CardSuit } from '../../lib/cards';

export type CardFace = 'face-up' | 'face-down';

export interface CardState {
  face: CardFace;
  highlighted: boolean;
  dimmed: boolean;
  played: boolean;
  trump: boolean;
  wild: boolean;
}

export const defaultCardState = (): CardState => ({
  face: 'face-up',
  highlighted: false,
  dimmed: false,
  played: false,
  trump: false,
  wild: false,
});

export interface CardProps {
  rank: CardRank | 'JOKER';
  suit?: CardSuit;
  state?: Partial<CardState>;
  className?: string;
}

const suitColor = (suit: CardSuit): string =>
  suit === 'H' || suit === 'D' ? 'var(--color-suit-red)' : 'var(--color-suit-black)';

const renderSuitPath = (suit: CardSuit): string => {
  switch (suit) {
    case 'S':
      return 'M12 2C9 6 4.6 9.8 4.6 14.3A7.4 7.4 0 0 0 12 21.7A7.4 7.4 0 0 0 19.4 14.3C19.4 9.8 15 6 12 2ZM9.3 21.2H14.7L16.5 24H7.5L9.3 21.2Z';
    case 'H':
      return 'M12 22L4.7 14.8A5.3 5.3 0 0 1 12 7.1A5.3 5.3 0 0 1 19.3 14.8L12 22Z';
    case 'D':
      return 'M12 2L20 12L12 22L4 12L12 2Z';
    case 'C':
      return 'M12 9.1A4.1 4.1 0 1 1 12 0.9A4.1 4.1 0 0 1 12 9.1ZM7.1 13A4.2 4.2 0 1 1 7.1 4.6A4.2 4.2 0 0 1 7.1 13ZM16.9 13A4.2 4.2 0 1 1 16.9 4.6A4.2 4.2 0 0 1 16.9 13ZM10.8 11.8H13.2V18L16.3 23H7.7L10.8 18V11.8Z';
  }
};

const cornerRankLabel = (rank: CardRank | 'JOKER'): string => {
  if (rank === 'JOKER') {
    return 'JKR';
  }
  return rank;
};

const stateClassName = (state: CardState): string =>
  [
    'cb-card',
    state.highlighted ? 'cb-card--highlighted' : '',
    state.dimmed ? 'cb-card--dimmed' : '',
    state.played ? 'cb-card--played' : '',
  ]
    .filter(Boolean)
    .join(' ');

const backPatternPath =
  'M0 56L56 0M-18 38L38 -18M18 74L74 18M54 110L110 54M90 146L146 90M126 182L182 126M162 218L218 162M198 254L254 198';

export default function Card({ rank, suit, state: stateProp, className }: CardProps) {
  const state: CardState = { ...defaultCardState(), ...stateProp };
  const isJoker: boolean = rank === 'JOKER';

  if (!isJoker && !suit) {
    throw new Error('suit is required for non-joker cards');
  }

  const label: string = cardToA11yLabel(rank, suit);
  const stateSuffix: string[] = [];
  if (state.face === 'face-down') stateSuffix.push('face down');
  if (state.highlighted) stateSuffix.push('highlighted');
  if (state.dimmed) stateSuffix.push('dimmed');
  if (state.played) stateSuffix.push('played');
  if (state.trump) stateSuffix.push('trump');
  if (state.wild) stateSuffix.push('wild');
  const ariaLabel: string = [label, ...stateSuffix].join(', ');

  const suitFill: string = suit ? suitColor(suit) : 'var(--color-accent)';
  const wrapperClass: string = [stateClassName(state), className].filter(Boolean).join(' ');

  return (
    <div class={wrapperClass}>
      <svg
        role="img"
        aria-label={ariaLabel}
        viewBox="0 0 180 252"
        class="cb-card__svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="4" y="4" width="172" height="244" rx="15" fill="var(--color-card-bg)" stroke="var(--color-card-stroke)" strokeWidth="2" />
        {state.face === 'face-down' ? (
          <>
            <rect x="12" y="12" width="156" height="228" rx="11" fill="var(--color-card-back-bg)" />
            <path d={backPatternPath} transform="translate(12 12)" stroke="var(--color-card-back-line)" strokeWidth="1.4" />
            <rect x="46" y="95" width="88" height="62" rx="9" fill="var(--color-card-bg)" stroke="var(--color-card-stroke-soft)" />
            <text x="90" y="133" textAnchor="middle" class="cb-card__glyph" style={{ fill: 'var(--color-card-back-line)' }}>
              ♠ ♥ ♦ ♣
            </text>
          </>
        ) : (
          <>
            <g style={{ fill: suitFill }}>
              <text x="18" y="34" class="cb-card__rank">{cornerRankLabel(rank)}</text>
              {!isJoker && suit && <path d={renderSuitPath(suit)} transform="translate(16 40) scale(1.2)" />}
            </g>
            <g transform="rotate(180 90 126)" style={{ fill: suitFill }}>
              <text x="18" y="34" class="cb-card__rank">{cornerRankLabel(rank)}</text>
              {!isJoker && suit && <path d={renderSuitPath(suit)} transform="translate(16 40) scale(1.2)" />}
            </g>
            {isJoker ? (
              <>
                <text x="90" y="120" textAnchor="middle" class="cb-card__joker">
                  JOKER
                </text>
                <text x="90" y="150" textAnchor="middle" class="cb-card__joker-subtitle">
                  wild
                </text>
              </>
            ) : (
              suit && (
                <path
                  d={renderSuitPath(suit)}
                  transform="translate(60 86) scale(2.5)"
                  style={{ fill: suitFill }}
                />
              )
            )}
          </>
        )}
        {state.highlighted && (
          <rect x="4" y="4" width="172" height="244" rx="15" fill="none" stroke="var(--color-accent)" strokeWidth="3.5" />
        )}
      </svg>
      {(state.trump || state.wild) && (
        <div class="cb-card__markers" aria-hidden="true">
          {state.trump && <span class="cb-card__marker">Trump</span>}
          {state.wild && <span class="cb-card__marker">Wild</span>}
        </div>
      )}
    </div>
  );
}
