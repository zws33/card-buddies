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
      // Fitted to a reference pip set: W/H 0.98, shoulders at 65% of height, lobes
      // hanging to 83% beside a narrow stem. The stem is a second subpath that meets
      // the body above the notch, so notches open between lobe and stem below it.
      return 'M12 1.48C13.4 5.6 22.24 9 22.24 13.68C22.24 17.68 18.6 18.95 16.2 18.95C15.1 18.95 15 18.3 12 17.3C9 18.3 8.9 18.95 7.8 18.95C5.4 18.95 1.76 17.68 1.76 13.68C1.76 9 10.6 5.6 12 1.48ZM12 13.5C13.4 15.2 13.02 17.2 13.02 18.6C13.02 19.6 14.5 21.92 15.5 22.52L8.5 22.52C9.5 21.92 10.98 19.6 10.98 18.6C10.98 17.2 10.6 15.2 12 13.5Z';
    case 'H':
      // W/H 1.09: two r=5.24 lobe circles centred at (7.36, 8.21) and (16.64, 8.21),
      // meeting in a cleft at their upper intersection (12, 5.78), then convex flanks
      // to a 56-degree tip.
      return 'M12 21.03C10.12 17.5 2.12 15.2 2.12 8.21C2.12 5.31 4.47 2.97 7.36 2.97C9.31 2.97 11.1 4.05 12 5.78C12.9 4.05 14.69 2.97 16.64 2.97C19.53 2.97 21.88 5.31 21.88 8.21C21.88 15.2 13.88 17.5 12 21.03Z';
    case 'D':
      // W/H 0.74 with edges bowed inward 0.55 units, which sharpens all four points.
      // The reference pip measures consistently inside a straight-edged rhombus.
      return 'M12 1.2C14.22 5.13 16.88 8.73 19.98 12C16.88 15.27 14.22 18.87 12 22.8C9.78 18.87 7.12 15.27 4.02 12C7.12 8.73 9.78 5.13 12 1.2Z';
    case 'C':
      // W/H 1.05: a r=4.84 lobe at (12, 7) over r=4.96 lobes at (6.68, 14.68) and
      // (17.32, 14.68). The lower pair does not quite meet, so the stem subpath runs up
      // to y=8.5 to bridge the centre; all subpaths wind clockwise for nonzero fill.
      return 'M7.16 7A4.84 4.84 0 0 1 16.84 7A4.84 4.84 0 0 1 7.16 7ZM1.72 14.68A4.96 4.96 0 0 1 11.64 14.68A4.96 4.96 0 0 1 1.72 14.68ZM12.36 14.68A4.96 4.96 0 0 1 22.28 14.68A4.96 4.96 0 0 1 12.36 14.68ZM12 8.5C14.3 10.6 13.9 14.8 12.81 18.2C12.81 19.7 13.88 21.23 15.08 21.83L8.92 21.83C10.12 21.23 11.19 19.7 11.19 18.2C10.1 14.8 9.7 10.6 12 8.5Z';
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
