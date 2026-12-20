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
  mood: string[];
}

export const fmtRange = (min: number, max: number): string =>
  min === max ? `${min}` : `${min}–${max}`;
