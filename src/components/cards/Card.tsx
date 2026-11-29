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
      // One closed outline: apex, out to the shoulders at y=14.6, around the lobes, then
      // concave into the stem. The stem is part of the outline, not a separate subpath,
      // so the lobe bottoms and the foot stay joined at every size.
      return 'M12 1.2C12.9 5.6 21.1 10.2 21.1 14.6C21.1 20.2 14.4 19.2 14.4 19.8C14.4 21.8 15.7 22.4 16 22.9L8 22.9C8.3 22.4 9.6 21.8 9.6 19.8C9.6 19.2 2.9 20.2 2.9 14.6C2.9 10.2 11.1 5.6 12 1.2Z';
    case 'H':
      // Round lobes crowning at y=1.7, a V cleft at (12, 6.3), and concave flanks
      // sweeping to the tip. Straight flanks would read as a cone, not a heart.
      return 'M12 22.7C10.1 19.6 2.9 15.5 2.9 10.4C2.9 5.9 4.7 1.7 8.3 1.7C10.3 1.7 11 3.5 12 6.3C13 3.5 13.7 1.7 15.7 1.7C19.3 1.7 21.1 5.9 21.1 10.4C21.1 15.5 13.9 19.6 12 22.7Z';
    case 'D':
      // Rhombus at a 0.69 width/height ratio with edges bowed out 0.45 units; dead-straight
      // edges at 0.8 read as a kite next to the other three pips.
      return 'M12 1.2C14.8 4.6 17.3 8.2 19.4 12C17.3 15.8 14.8 19.4 12 22.8C9.2 19.4 6.7 15.8 4.6 12C6.7 8.2 9.2 4.6 12 1.2Z';
    case 'C':
      // Three r=5 lobes on a r=4.8 triangle: lobe centers sit inside each other's radius,
      // so the union has no gap at the center. All subpaths wind clockwise for nonzero fill.
      return 'M7 6.2A5 5 0 0 1 17 6.2A5 5 0 0 1 7 6.2ZM2.84 13.4A5 5 0 0 1 12.84 13.4A5 5 0 0 1 2.84 13.4ZM11.16 13.4A5 5 0 0 1 21.16 13.4A5 5 0 0 1 11.16 13.4ZM12 10C12 16.3 13.3 20 15.9 22.6L8.1 22.6C10.7 20 12 16.3 12 10Z';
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
