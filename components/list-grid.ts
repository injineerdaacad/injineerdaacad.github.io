// How many columns a list of cards takes by its count, so every row is full and no card is alone.
export const ListColumns = { one: 1, two: 2, three: 3 } as const;
export type ListColumns = (typeof ListColumns)[keyof typeof ListColumns];

const PAIR = 2;

const TRIPLE = 3;

// Literal class names, so Tailwind finds each one.
// Three columns wait for 1280 px: narrower, the same short lines wrap unevenly and rows stop ending level.
const GRID_CLASSES = {
  one: "grid grid-cols-1 gap-4",
  two: "grid grid-cols-1 gap-4 md:grid-cols-2",
  three: "grid grid-cols-1 gap-4 xl:grid-cols-3",
  threeInPairs: "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3",
} as const;

export const LIST_ITEM_CLASS = "flex min-w-0";

export function findListColumns(count: number): ListColumns {
  if (count <= 1) {
    return ListColumns.one;
  }

  return count % TRIPLE === 0 ? ListColumns.three : ListColumns.two;
}

// 5 or 7 cards leave one alone in a row whatever the columns, so the content must not have them.
export function isLevelCount(count: number): boolean {
  return count <= 1 || count % PAIR === 0 || count % TRIPLE === 0;
}

export function findListGridClass(count: number): string {
  const columns = findListColumns(count);

  if (columns === ListColumns.one) {
    return GRID_CLASSES.one;
  }

  if (columns === ListColumns.two) {
    return GRID_CLASSES.two;
  }

  return count % PAIR === 0 ? GRID_CLASSES.threeInPairs : GRID_CLASSES.three;
}
