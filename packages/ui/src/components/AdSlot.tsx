import React from 'react';

interface AdSlotProps {
  slotLabel: string;
  className?: string;
}

/**
 * Policy-safe ad container with clear visual separation from interactive tool buttons.
 * Replace inner placeholder with Google AdSense <ins class="adsbygoogle"> after approval.
 */
export function AdSlot({ slotLabel, className = '' }: AdSlotProps) {
  return (
    <aside
      aria-label={`Advertisement - ${slotLabel}`}
      className={`my-6 flex min-h-[90px] w-full items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-xs font-medium tracking-wide text-slate-400 ${className}`}
    >
      <span>AD SPACE ({slotLabel})</span>
    </aside>
  );
}
