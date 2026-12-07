import { FunctionalComponent, h } from '@stencil/core';
import { cn } from '@/utils/cn';

export interface UiIconProps {
  svg: string;
  class?: string;
  label?: string;
}

/**
 * Renders a static SVG icon from `lucide-static` with Tailwind sizing support.
 */
export const UiIcon: FunctionalComponent<UiIconProps> = ({ svg, class: className, label }) => {
  return (
    <span
      class={cn(
        'inline-flex size-4 shrink-0 items-center justify-center [&>svg]:size-full',
        className,
      )}
      aria-hidden={label === undefined ? 'true' : undefined}
      aria-label={label}
      role={label !== undefined ? 'img' : undefined}
      innerHTML={svg}
    />
  );
};
