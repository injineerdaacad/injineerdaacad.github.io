// How a list of cards fills its rows by how many it has, so no card is ever left alone in a row.
import { buildClasses } from "./class-names";

const ROW_LENGTH = 3;

const PAIR_LENGTH = 2;

// Literal class names, so Tailwind finds each one.
const LIST_CLASSES = {
  single: "grid grid-cols-1 gap-4",
  several: "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6",
} as const;

const ITEM_CLASSES = {
  base: "flex min-w-0",
  lastOfPairs: "md:col-span-2",
  third: "lg:col-span-2",
  half: "lg:col-span-3",
} as const;

// A remainder of one pairs the last two rows instead, so 4 is 2 + 2 and 7 is 3 + 2 + 2.
const PAIRED_COUNT_BY_REMAINDER: Readonly<Record<number, number>> = { 0: 0, 1: 4, 2: 2 };

function isSeveral(count: number): boolean {
  return count > 1;
}

export function findListGridClass(count: number): string {
  return isSeveral(count) ? LIST_CLASSES.several : LIST_CLASSES.single;
}

export function findListItemClass(count: number, index: number): string {
  if (!isSeveral(count)) {
    return ITEM_CLASSES.base;
  }

  const pairedCount = PAIRED_COUNT_BY_REMAINDER[count % ROW_LENGTH] ?? 0;
  const isOddLast = count % PAIR_LENGTH !== 0 && index === count - 1;

  return buildClasses(
    ITEM_CLASSES.base,
    isOddLast && ITEM_CLASSES.lastOfPairs,
    index >= count - pairedCount ? ITEM_CLASSES.half : ITEM_CLASSES.third,
  );
}
