import type { ComponentChildren } from 'preact';

export default function Pill({ children }: { children: ComponentChildren }) {
  return (
    <span class="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs text-accent">
      {children}
    </span>
  );
}
