import Pill from './Pill';
import { fmtRange, type GameItem } from './gameItem';

export default function GameCardList({ games }: { games: GameItem[] }) {
  return (
    <ul
      role="list"
      class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-3 sm:hidden"
    >
      {games.map((g) => (
        <li class="@container relative flex flex-col gap-3 rounded-lg border border-neutral-200 bg-white p-4 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent has-[a:active]:bg-neutral-100">
          <div>
            <h3 class="text-base font-medium">
              <a
                href={g.href}
                class="text-accent after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
              >
                {g.title}
              </a>
            </h3>
            <p class="mt-0.5 text-sm text-neutral-500">{g.tagline}</p>
          </div>
          <dl class="grid grid-cols-2 gap-x-4 gap-y-2 text-sm @md:grid-cols-4">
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
          <ul role="list" aria-label="Moods" class="flex flex-wrap gap-1.5">
            {g.mood.map((tag) => (
              <li>
                <Pill>{tag}</Pill>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
