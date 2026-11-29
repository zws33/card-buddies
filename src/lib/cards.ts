export const CARD_SUITS = ['S', 'H', 'D', 'C'] as const;
export const CARD_RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'] as const;
export const FACE_CARD_RANKS = ['J', 'Q', 'K'] as const;

export type CardSuit = (typeof CARD_SUITS)[number];
export type CardRank = (typeof CARD_RANKS)[number];
export type FaceCardRank = (typeof FACE_CARD_RANKS)[number];

export type StandardCardCode = `${CardRank}${CardSuit}`;
export type CardCode = StandardCardCode | 'JOKER';

export interface ParsedStandardCard {
  kind: 'standard';
  code: StandardCardCode;
  rank: CardRank;
  suit: CardSuit;
}

export interface ParsedJokerCard {
  kind: 'joker';
  code: 'JOKER';
  rank: 'JOKER';
}

export type ParsedCard = ParsedStandardCard | ParsedJokerCard;

const CARD_RANK_SET: ReadonlySet<string> = new Set(CARD_RANKS);
const CARD_SUIT_SET: ReadonlySet<string> = new Set(CARD_SUITS);

export const isCardSuit = (value: string): value is CardSuit => CARD_SUIT_SET.has(value);
export const isCardRank = (value: string): value is CardRank => CARD_RANK_SET.has(value);

export const isCardCode = (value: string): value is CardCode => {
  if (value === 'JOKER') {
    return true;
  }

  const match: RegExpMatchArray | null = value.match(/^([A2-9JQK]|10)([SHDC])$/);
  if (!match) {
    return false;
  }

  const [, rank, suit] = match;
  return isCardRank(rank) && isCardSuit(suit);
};

export const parseCardCode = (value: string): ParsedCard => {
  if (!isCardCode(value)) {
    throw new Error(`Invalid CardCode: "${value}". Expected KS, 10H, JD, or JOKER.`);
  }

  if (value === 'JOKER') {
    return { kind: 'joker', code: 'JOKER', rank: 'JOKER' };
  }

  const match: RegExpMatchArray = value.match(/^([A2-9JQK]|10)([SHDC])$/) as RegExpMatchArray;
  const rank: string = match[1];
  const suit: string = match[2];

  if (!isCardRank(rank) || !isCardSuit(suit)) {
    throw new Error(`Invalid CardCode: "${value}".`);
  }

  return {
    kind: 'standard',
    code: value,
    rank,
    suit,
  };
};

const SUIT_WORDS: Record<CardSuit, string> = {
  S: 'spades',
  H: 'hearts',
  D: 'diamonds',
  C: 'clubs',
};

const RANK_WORDS: Record<CardRank, string> = {
  A: 'Ace',
  '2': '2',
  '3': '3',
  '4': '4',
  '5': '5',
  '6': '6',
  '7': '7',
  '8': '8',
  '9': '9',
  '10': '10',
  J: 'Jack',
  Q: 'Queen',
  K: 'King',
};

export const rankToLabel = (rank: CardRank): string => RANK_WORDS[rank];
export const suitToLabel = (suit: CardSuit): string => SUIT_WORDS[suit];

export const cardToA11yLabel = (rank: CardRank | 'JOKER', suit?: CardSuit): string => {
  if (rank === 'JOKER') {
    return 'Joker';
  }

  if (!suit) {
    throw new Error('suit is required for non-joker cards');
  }

  return `${rankToLabel(rank)} of ${suitToLabel(suit)}`;
};

export const STANDARD_DECK_CODES: readonly StandardCardCode[] = CARD_SUITS.flatMap((suit) =>
  CARD_RANKS.map((rank) => `${rank}${suit}` as StandardCardCode),
);

export const DECK_WITH_JOKER_CODES: readonly CardCode[] = [...STANDARD_DECK_CODES, 'JOKER'];
