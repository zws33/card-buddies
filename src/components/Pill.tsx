import type { ComponentChildren } from 'preact';

export default function Pill({ children }: { children: ComponentChildren }) {
  return (
    <span class="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs text-neutral-700">
      {children}
    </span>
  );
}
