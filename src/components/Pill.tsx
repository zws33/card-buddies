import type { ComponentChildren } from 'preact';

export default function Pill({ children }: { children: ComponentChildren }) {
  return (
    <span class="rounded-full bg-accent px-2.5 py-0.5 text-xs text-white">
      {children}
    </span>
  );
}
