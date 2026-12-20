import { fmtRange, type GameItem } from './gameItem';

export default function GameTable({ games }: { games: GameItem[] }) {
  return (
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
        {games.map((g) => (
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
  );
}
