export const MOODS = ['banter', 'rowdy', 'relaxed', 'thinky', 'cutthroat', 'tense'] as const;
export type Mood = (typeof MOODS)[number];

export const MOOD_HINTS: Record<Mood, string> = {
  banter: 'Teasing and table talk are part of the fun',
  rowdy: 'Loud, silly, big-group energy',
  relaxed: 'Low pressure, easy to chat while playing',
  thinky: 'Head-down planning and counting',
  cutthroat: 'Take-that play, stealing, punishing the leader',
  tense: 'Big bids, bluffs, all-or-nothing moments',
};

export interface GameItem {
  slug: string;
  href: string;
  title: string;
  family: string;
  tagline: string;
  playersMin: number;
  playersMax: number;
  lengthMin: number;
  lengthMax: number;
  teachMinutes: number;
  luck: number;
  skill: number;
  partnership: boolean;
  mood: Mood[];
}

export const fmtRange = (min: number, max: number): string =>
  min === max ? `${min}` : `${min}–${max}`;
