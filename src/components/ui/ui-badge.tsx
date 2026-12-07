import { FunctionalComponent, h } from '@stencil/core';
import { cn } from '@/utils/cn';

export type BadgeTone = 'neutral' | 'sky' | 'emerald' | 'amber';

export interface UiBadgeProps {
  tone?: BadgeTone;
  class?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'border-slate-700 bg-slate-800/80 text-slate-200',
  sky: 'border-sky-500/40 bg-sky-500/15 text-sky-300',
  emerald: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
  amber: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
};

/**
 * Lightweight status badge built as a Stencil Functional Component.
 */
export const UiBadge: FunctionalComponent<UiBadgeProps> = (
  { tone = 'neutral', class: className },
  children,
) => {
  return (
    <span
      class={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
};
