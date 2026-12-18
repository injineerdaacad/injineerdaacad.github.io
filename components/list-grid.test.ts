// Checks that a list of any length fills its rows with no card left alone, on a tablet and a laptop.
import assert from "node:assert/strict";
import { test } from "node:test";
import { findListGridClass, findListItemClass } from "./list-grid";

const WIDE_COLUMNS = 6;

const MEDIUM_COLUMNS = 2;

function findSpan(itemClass: string, prefix: string): number {
  const match = itemClass.match(new RegExp(`(?:^| )${prefix}:col-span-(\\d+)`));

  return match?.[1] === undefined ? 1 : Number(match[1]);
}

function buildRows(count: number, prefix: string, columns: number): number[][] {
  const rows: number[][] = [[]];

  for (let index = 0; index < count; index += 1) {
    const span = findSpan(findListItemClass(count, index), prefix);
    const row = rows.at(-1) ?? [];
    const used = row.reduce((total, rowSpan) => total + rowSpan, 0);

    if (used + span > columns) {
      rows.push([span]);
    } else {
      row.push(span);
    }
  }

  return rows;
}

test("a single card takes the whole width at every size", () => {
  assert.equal(findListGridClass(1).includes("grid-cols-"), true);
  assert.equal(/(?:md|lg):grid-cols-/.test(findListGridClass(1)), false);
  assert.equal(findListItemClass(1, 0).includes("col-span"), false);
});

test("from lg up the rows are what the owner asked for", () => {
  const expected: Record<number, number[]> = {
    2: [2],
    3: [3],
    4: [2, 2],
    5: [3, 2],
    6: [3, 3],
    7: [3, 2, 2],
    8: [3, 3, 2],
    9: [3, 3, 3],
    10: [3, 3, 2, 2],
  };

  for (const [count, rowLengths] of Object.entries(expected)) {
    const rows = buildRows(Number(count), "lg", WIDE_COLUMNS);

    assert.deepEqual(
      rows.map((row) => row.length),
      rowLengths,
      `${count} cards`,
    );
  }
});

test("every row is full and no card is alone in one, from 2 to 30 cards", () => {
  for (let count = 2; count <= 30; count += 1) {
    assert.equal(findListGridClass(count).includes(`lg:grid-cols-${WIDE_COLUMNS}`), true);

    for (const row of buildRows(count, "lg", WIDE_COLUMNS)) {
      assert.equal(
        row.reduce((total, span) => total + span, 0),
        WIDE_COLUMNS,
        `${count} cards`,
      );
      assert.equal(row.length > 1, true, `${count} cards`);
    }
  }
});

test("on a tablet cards pair up and an odd last card spans the row", () => {
  for (let count = 2; count <= 30; count += 1) {
    assert.equal(findListGridClass(count).includes(`md:grid-cols-${MEDIUM_COLUMNS}`), true);

    for (const row of buildRows(count, "md", MEDIUM_COLUMNS)) {
      assert.equal(
        row.reduce((total, span) => total + span, 0),
        MEDIUM_COLUMNS,
        `${count} cards`,
      );
    }
  }
});

test("a phone shows one card to a row", () => {
  for (let count = 0; count <= 10; count += 1) {
    assert.equal(findListGridClass(count).split(" ").includes("grid-cols-1"), true);

    for (let index = 0; index < count; index += 1) {
      assert.equal(/(?:^| )col-span-/.test(findListItemClass(count, index)), false);
    }
  }
});
