// Joins class names, and the class lists more than one component uses.
export function buildClasses(...classes: readonly (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

// Wide enough for the eight menu links on one row at 1280 px, in Somali too.
export const CONTAINER_CLASS = "mx-auto w-full max-w-6xl px-4 sm:px-6";

// A narrow row wraps whole segments, never a segment's word a letter at a time.
export const SEGMENTED_CLASS =
  "inline-flex max-w-full flex-wrap gap-1 rounded-md bg-surface-sunken p-1";

export const SEGMENT_CLASS = `toned inline-flex h-7 shrink-0 items-center justify-center gap-1.5 rounded-sm border px-3 text-sm font-semibold whitespace-nowrap [&_svg]:size-4 ${FOCUS_RING}`;

export const BUTTON_CLASS = `inline-flex min-h-9 max-w-full items-center justify-center gap-2 rounded-md border px-4 py-1.5 text-sm font-semibold active:scale-98 [&_svg]:size-4 [&_svg]:shrink-0 ${FOCUS_RING}`;

export const PRIMARY_BUTTON_CLASS = `${BUTTON_CLASS} border-primary bg-primary text-on-primary hover:border-primary-hover hover:bg-primary-hover`;

// Quiet on a card, so the icon alone carries the button's colour.
export const SECONDARY_BUTTON_CLASS = `${BUTTON_CLASS} border-border-strong/50 bg-surface text-text hover:border-(--tone) hover:bg-[color-mix(in_srgb,var(--tone)_10%,var(--surface))] [&_svg]:text-(--tone)`;

export const CHIP_CLASS =
  "inline-flex max-w-full items-center rounded-md bg-surface-sunken px-2 py-0.5 text-xs font-medium break-words text-text-muted";

export const CARD_CLASS = "card";
