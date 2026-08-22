"use client";

import { useId } from "react";

type Props = {
  phase: number;
  className?: string;
};

export default function MoonPhaseIcon({ phase, className }: Props) {
  const maskId = useId();
  const r = 9;
  const cx = 12;
  const cy = 12;
  const dx = phase <= 0.5 ? 4 * r * phase : -4 * r * (1 - phase);

  return (
    <svg viewBox="0 0 24 24" className={className}>
      <defs>
        <mask id={maskId}>
          <rect width="24" height="24" fill="black" />
          <circle cx={cx} cy={cy} r={r} fill="white" />
          <circle cx={cx + dx} cy={cy} r={r} fill="black" />
        </mask>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="currentColor" strokeOpacity={0.3} strokeWidth={1} />
      <circle cx={cx} cy={cy} r={r} fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  );
}
