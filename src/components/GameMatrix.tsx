import { useMemo, useState } from 'preact/hooks';
import GameCardList from './GameCardList';
import GameTable from './GameTable';
import type { GameRow } from './gameRow';

export type { GameRow };

type LengthBucket = 'any' | 'short' | 'medium' | 'long';

const bucketMatches = (g: GameRow, b: LengthBucket): boolean =>
  b === 'any' ||
  (b === 'short' && g.lengthMin <= 30) ||
  (b === 'medium' && g.lengthMin <= 60 && g.lengthMax >= 30) ||
  (b === 'long' && g.lengthMax >= 60);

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

      <GameCardList games={visible} />

      <div class="overflow-x-auto">
        <GameTable games={visible} />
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
