// Checks that each card list fills its rows with no card alone, from a phone to a wide laptop.
import assert from "node:assert/strict";
import { test } from "node:test";
import { LOCALIZED_CONTENT } from "@/content/locales";
import { findListColumns, findListGridClass, isLevelCount, ListColumns } from "./list-grid";

const Screen = { phone: "", tablet: "md:", laptop: "lg:", wide: "xl:" } as const;
type Screen = (typeof Screen)[keyof typeof Screen];

const SCREEN_ORDER: readonly Screen[] = Object.values(Screen);

function findColumnsOn(gridClass: string, screen: Screen): number {
  const upTo = SCREEN_ORDER.slice(0, SCREEN_ORDER.indexOf(screen) + 1);
  let columns = 1;

  for (const prefix of upTo) {
    const match = gridClass.match(new RegExp(`(?:^| )${prefix}grid-cols-(\\d+)(?: |$)`));
    columns = match?.[1] === undefined ? columns : Number(match[1]);
  }

  return columns;
}

function listRowLengths(count: number, columns: number): number[] {
  const rows: number[] = [];

  for (let left = count; left > 0; left -= columns) {
    rows.push(Math.min(left, columns));
  }

  return rows;
}

test("rows from 1280 px up fill by count, with no card alone on a row", () => {
  const expected: Record<number, number[]> = {
    1: [1],
    2: [2],
    3: [3],
    4: [2, 2],
    6: [3, 3],
    8: [2, 2, 2, 2],
    9: [3, 3, 3],
  };

  for (const [count, rowLengths] of Object.entries(expected)) {
    const columns = findColumnsOn(findListGridClass(Number(count)), Screen.wide);

    assert.deepEqual(listRowLengths(Number(count), columns), rowLengths, `${count} cards`);
  }
});

test("a level count fills every row at every size", () => {
  for (let count = 2; count <= 30; count += 1) {
    if (!isLevelCount(count)) continue;

    for (const screen of SCREEN_ORDER) {
      const columns = findColumnsOn(findListGridClass(count), screen);

      for (const length of listRowLengths(count, columns)) {
        assert.equal(length, columns, `${count} cards on "${screen}"`);
      }
    }
  }
});

test("one card takes the whole width and a phone shows one card a row", () => {
  assert.equal(findListColumns(1), ListColumns.one);

  for (const screen of SCREEN_ORDER) {
    assert.equal(findColumnsOn(findListGridClass(1), screen), 1);
  }

  for (let count = 0; count <= 12; count += 1) {
    assert.equal(findColumnsOn(findListGridClass(count), Screen.phone), 1, `${count} cards`);
  }
});

test("5 and 7 are the counts no grid can level", () => {
  assert.deepEqual(
    [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((count) => !isLevelCount(count)),
    [5, 7],
  );
});

test("every card list on both pages has a count that fills its rows", () => {
  for (const [locale, { profile }] of Object.entries(LOCALIZED_CONTENT)) {
    const lists = {
      experience: profile.experience,
      mainProjects: profile.projects.filter(({ isSmall }) => !isSmall),
      smallProjects: profile.projects.filter(({ isSmall }) => isSmall),
      education: profile.education,
      awards: profile.awards,
      contacts: profile.contacts,
    };

    for (const [name, list] of Object.entries(lists)) {
      assert.equal(isLevelCount(list.length), true, `${locale} ${name}: ${list.length} cards`);
    }
  }
});
