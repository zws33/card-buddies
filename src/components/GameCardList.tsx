import Pill from './Pill';
import { fmtRange, type GameItem } from './gameItem';

export default function GameCardList({ games }: { games: GameItem[] }) {
  return (
    <ul class="flex flex-col gap-3 sm:hidden">
      {games.map((g) => (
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
          </dl>
          <footer class="flex flex-wrap gap-1.5 border-t border-neutral-100 px-4 py-2.5">
            {g.mood.map((tag) => (
              <Pill>{tag}</Pill>
            ))}
          </footer>
        </li>
      ))}
    </ul>
  );
}
