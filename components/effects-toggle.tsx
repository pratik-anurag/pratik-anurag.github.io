"use client";

import { useTheme } from "@/components/theme-provider";

export function EffectsToggle() {
  const { effects, toggleEffects } = useTheme();
  return (
    <button className="effect-toggle" type="button" onClick={toggleEffects} aria-label="Scene effects" aria-pressed={effects} title={`${effects ? "Disable" : "Enable"} scene effects`}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m14 3 2.4 6.6L23 12l-6.6 2.4L14 21l-2.4-6.6L5 12l6.6-2.4L14 3Z" />
        <path d="M4 2v4M2 4h4M4 18v4M2 20h4" />
        {!effects && <path d="M3 3 21 21" />}
      </svg>
    </button>
  );
}
