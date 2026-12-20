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

  const playerOptions = useMemo(() => {
    const lo = Math.min(...games.map((g) => g.playersMin));
    const hi = Math.max(...games.map((g) => g.playersMax));
    return Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  }, [games]);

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
      <div class="mb-4 grid grid-cols-2 gap-3 text-sm sm:flex sm:flex-wrap sm:items-end sm:gap-4">
        <label class="flex flex-col gap-1">
          <span class="text-neutral-600">Players</span>
          <select
            class="min-h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-base sm:w-auto sm:text-sm"
            value={players ?? ''}
            onChange={(e) => {
              const v = (e.currentTarget as HTMLSelectElement).value;
              setPlayers(v === '' ? null : Number(v));
            }}
          >
            <option value="">Any</option>
            {playerOptions.map((n) => (
              <option value={n}>{n}</option>
            ))}
          </select>
        </label>
        <label class="flex flex-col gap-1">
          <span class="text-neutral-600">Length</span>
          <select
            class="min-h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-base sm:w-auto sm:text-sm"
            value={length}
            onChange={(e) => setLength((e.currentTarget as HTMLSelectElement).value as LengthBucket)}
          >
            <option value="any">Any</option>
            <option value="short">Quick (under 30 min)</option>
            <option value="medium">Medium (30–60 min)</option>
            <option value="long">Long (60+ min)</option>
          </select>
        </label>
        <p role="status" aria-live="polite" class="col-span-2 text-neutral-500 sm:col-span-1 sm:ml-auto">{visible.length} of {games.length} games</p>
      </div>

      <ul class="flex flex-col gap-3 sm:hidden">
        {visible.map((g) => (
          <li class="rounded-lg border border-neutral-200 bg-white">
            <a href={g.href} class="block min-h-11 rounded-t-lg px-4 pb-2 pt-3 active:bg-neutral-100">
              <span class="text-base font-medium text-accent">{g.title}</span>
              <span class="mt-0.5 block text-sm text-neutral-500">{g.tagline}</span>
            </a>
            <dl class="grid grid-cols-2 gap-x-4 gap-y-2 px-4 pb-3 text-sm">
              <div>
                <dt class="text-neutral-500">Players</dt>
                <dd>{fmtRange(g.playersMin, g.playersMax)}{g.partnership ? ' · teams' : ''}</dd>
              </div>
              <div>
                <dt class="text-neutral-500">Length</dt>
                <dd>{fmtRange(g.lengthMin, g.lengthMax)} min</dd>
              </div>
              <div>
                <dt class="text-neutral-500">Luck</dt>
                <dd>{g.luck}/5</dd>
              </div>
              <div>
                <dt class="text-neutral-500">Skill</dt>
                <dd>{g.skill}/5</dd>
              </div>
              <div class="col-span-2">
                <dt class="text-neutral-500">Mood</dt>
                <dd class="text-neutral-700">{g.mood.join(', ')}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      <div class="overflow-x-auto">
        <table class="hidden w-full min-w-[40rem] sm:table text-left text-sm">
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
        {visible.length === 0 && (
          <div class="py-6">
            <p class="text-neutral-500">No games match. Try loosening a filter.</p>
            <button
              type="button"
              class="mt-3 min-h-11 rounded-md border border-neutral-300 bg-white px-4 text-sm font-medium active:bg-neutral-100"
              onClick={() => {
                setPlayers(null);
                setLength('any');
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
