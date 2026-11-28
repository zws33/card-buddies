import { useMemo, useState } from 'preact/hooks';

export interface GameRow {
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

type LengthBucket = 'any' | 'short' | 'medium' | 'long';

const bucketMatches = (g: GameRow, b: LengthBucket): boolean =>
  b === 'any' ||
  (b === 'short' && g.lengthMin <= 30) ||
  (b === 'medium' && g.lengthMin <= 60 && g.lengthMax >= 30) ||
  (b === 'long' && g.lengthMax >= 60);

const fmtRange = (min: number, max: number): string =>
  min === max ? `${min}` : `${min}–${max}`;

export default function GameMatrix({ games }: { games: GameRow[] }) {
  const [players, setPlayers] = useState<number | null>(null);
  const [length, setLength] = useState<LengthBucket>('any');

  const visible = useMemo(
    () =>
      games.filter(
        (g) =>
          (players === null || (players >= g.playersMin && players <= g.playersMax)) &&
          bucketMatches(g, length),
      ),
    [games, players, length],
  );

  return (
    <section>
      <div class="mb-4 flex flex-wrap items-end gap-4 text-sm">
        <label class="flex flex-col gap-1">
          <span class="text-neutral-600">Players</span>
          <select
            class="rounded border border-neutral-300 px-2 py-1"
            value={players ?? ''}
            onChange={(e) => {
              const v = (e.currentTarget as HTMLSelectElement).value;
              setPlayers(v === '' ? null : Number(v));
            }}
          >
            <option value="">Any</option>
            {[2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option value={n}>{n}</option>
            ))}
          </select>
        </label>
        <label class="flex flex-col gap-1">
          <span class="text-neutral-600">Length</span>
          <select
            class="rounded border border-neutral-300 px-2 py-1"
            value={length}
            onChange={(e) => setLength((e.currentTarget as HTMLSelectElement).value as LengthBucket)}
          >
            <option value="any">Any</option>
            <option value="short">Quick (under 30 min)</option>
            <option value="medium">Medium (30–60 min)</option>
            <option value="long">Long (60+ min)</option>
          </select>
        </label>
        <p class="ml-auto text-neutral-500">{visible.length} of {games.length} games</p>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[40rem] text-left text-sm">
          <thead class="border-b border-neutral-300 text-neutral-600">
            <tr>
              <th class="py-2 pr-3 font-medium">Game</th>
              <th class="py-2 pr-3 font-medium">Players</th>
              <th class="py-2 pr-3 font-medium">Length</th>
              <th class="py-2 pr-3 font-medium">Luck</th>
              <th class="py-2 pr-3 font-medium">Skill</th>
              <th class="py-2 font-medium">Mood</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((g) => (
              <tr class="border-b border-neutral-100 align-top">
                <td class="py-3 pr-3">
                  <a href={g.href} class="font-medium text-accent hover:underline">{g.title}</a>
                  <div class="text-neutral-500">{g.tagline}</div>
                </td>
                <td class="py-3 pr-3">{fmtRange(g.playersMin, g.playersMax)}{g.partnership ? ' · teams' : ''}</td>
                <td class="py-3 pr-3">{fmtRange(g.lengthMin, g.lengthMax)} min</td>
                <td class="py-3 pr-3">{g.luck}/5</td>
                <td class="py-3 pr-3">{g.skill}/5</td>
                <td class="py-3 text-neutral-600">{g.mood.join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && <p class="py-6 text-neutral-500">No games match. Try loosening a filter.</p>}
      </div>
    </section>
  );
}
