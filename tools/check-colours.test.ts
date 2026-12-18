// Checks the colour check on made-up files: white and black fail in any form, comments aside.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  isColourFile,
  isExceptedFile,
  listColourFindings,
  listColourProblems,
  listRepositoryColourProblems,
} from "./check-colours";

function listFound(path: string, lines: readonly string[]): string[] {
  return listColourFindings(path, lines.join("\n")).map(({ line, text }) => `${line} ${text}`);
}

test("finds white and black written in hex, with or without alpha, in any case", () => {
  const found = listFound("components/card.tsx", [
    'const a = "#fff";',
    'const b = "#FFFFFF";',
    'const c = "#ffffff80";',
    'const d = "#000";',
    'const e = "#0008";',
    'const f = "#000000";',
  ]);

  assert.deepEqual(found, ["1 #fff", "2 #FFFFFF", "3 #ffffff80", "4 #000", "5 #0008", "6 #000000"]);
});

test("finds white and black in rgb, hsl and oklch", () => {
  const found = listFound("app/globals.css", [
    ".a { color: rgb(255, 255, 255); }",
    ".b { color: rgba(0,0,0,0.5); }",
    ".c { color: rgb(0 0 0 / 40%); }",
    ".d { color: hsl(0, 0%, 100%); }",
    ".e { color: oklch(1 0 0); }",
    ".f { color: oklch(0 0 0 / 50%); }",
  ]);

  assert.deepEqual(
    found.map((line) => line.split(" ")[0]),
    ["1", "2", "3", "4", "5", "6"],
  );
});

test("finds Tailwind's white and black, with a variant or an opacity", () => {
  const found = listFound("components/status-badge.tsx", [
    'const a = "bg-white";',
    'const b = "hover:text-black/60";',
    'const c = "border-x-white";',
    'const d = "from-black via-white";',
  ]);

  assert.deepEqual(found, [
    "1 bg-white",
    "2 text-black",
    "3 border-x-white",
    "4 from-black",
    "4 via-white",
  ]);
});

test("finds the keywords as a colour's value in CSS, a style object and an SVG attribute", () => {
  const css = listFound("app/extra.css", [
    ".a { color: white; }",
    ".b { border: 1px solid black; }",
    ".c { background: linear-gradient(white, var(--surface)); }",
  ]);

  const tsx = listFound("components/site-mark.tsx", [
    'const style = { backgroundColor: "white" };',
    '<path fill="black" />',
  ]);

  assert.equal(css.length, 3);
  assert.equal(tsx.length, 2);
});

test("leaves near-whites, tokens, other words and the keywords outside a colour", () => {
  const found = listFound("components/fact-list.tsx", [
    'const a = "#fffffe #f0f0f0 #ffe #0001a2";',
    'const b = "rgb(255, 255, 254) oklch(0.985 0 0) hsl(0, 0%, 99%)";',
    'const c = "bg-surface text-on-brand whitespace-nowrap font-black";',
    'const d = { 900: "black", value: "White" };',
    'const e = "white-space: nowrap";',
  ]);

  assert.deepEqual(found, []);
});

test("leaves comments in code and in stylesheets", () => {
  assert.deepEqual(listFound("components/card.tsx", ["// bg-white once flashed here", "1;"]), []);
  assert.deepEqual(listFound("app/print.css", ["/* color: #fff */", ".a { color: red; }"]), []);
});

test("checks code and stylesheets, not tests or other files", () => {
  assert.equal(isColourFile("app/globals.css"), true);
  assert.equal(isColourFile("components/card.tsx"), true);
  assert.equal(isColourFile("components/list-grid.test.ts"), false);
  assert.equal(isColourFile("app/icon.svg"), false);
});

test("an entry ending in / covers its folder; any other covers one file", () => {
  const folder = { path: "app/print/", reason: "Paper." };
  const file = { path: "components/theme.ts", reason: "The palette." };

  assert.equal(isExceptedFile("app/print/page.tsx", folder), true);
  assert.equal(isExceptedFile("app/printer.tsx", folder), false);
  assert.equal(isExceptedFile("components/theme.ts", file), true);
  assert.equal(isExceptedFile("components/theme-switch.tsx", file), false);
});

test("fails a white in the code with its line, and passes a file on the list", () => {
  const problems = listColourProblems(
    new Map([
      ["components/card.tsx", 'const a = 1;\nconst b = "bg-white";\n'],
      ["app/print/page.tsx", 'const paper = "#fff";\n'],
    ]),
    [{ path: "app/print/", reason: "Paper." }],
  );

  assert.equal(problems.length, 1);
  assert.ok(problems[0]?.startsWith('components/card.tsx:2 has "bg-white", a white or black.'));
});

test("fails an entry on the list that has nothing left to excuse", () => {
  const problems = listColourProblems(new Map([["app/print/page.tsx", "const a = 1;\n"]]), [
    { path: "app/print/", reason: "Paper." },
  ]);

  assert.deepEqual(problems, [
    "tools/colours.config.ts: app/print/ holds no white or black any more: take it off the list.",
  ]);
});

test("this repository has no white or black outside its list", () => {
  assert.deepEqual(listRepositoryColourProblems(), []);
});
