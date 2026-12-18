// Fails a white or black colour in the code, so colours come from the tokens: bun run check:colours.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import ts from "typescript";
import { COLOUR_EXCEPTIONS, type ColourException } from "./colours.config";

const UI_RULES = "README.md#ui-rules";
const EXCEPTIONS_FILE = "tools/colours.config.ts";

const SCRIPT_FILE = /\.[cm]?[jt]sx?$/;
const STYLE_FILE = /\.css$/;
const STYLE_COMMENT = /\/\*[\s\S]*?\*\//g;

// Tests hold white and black on purpose.
const SKIPPED_FILE = /\.test\.[cm]?[jt]sx?$/;

const SEPARATOR = String.raw`(?:\s*,\s*|\s+)`;

const WHITE_OR_BLACK: readonly RegExp[] = [
  /#(?:(?:fff|000)[\da-f]?|(?:ffffff|000000)(?:[\da-f]{2})?)(?![\w-])/gi,
  new RegExp(
    String.raw`\brgba?\(\s*(?:255${SEPARATOR}255${SEPARATOR}255|0${SEPARATOR}0${SEPARATOR}0)(?![\d.%])`,
    "gi",
  ),
  new RegExp(
    String.raw`\bhsla?\(\s*[\d.]+(?:deg)?${SEPARATOR}[\d.]+%?${SEPARATOR}(?:100|0)%`,
    "gi",
  ),
  /\bokl(?:ch|ab)\(\s*(?:1(?:\.0+)?|100%|0(?:\.0+)?%?)(?![\d.%])/gi,
  /(?<![\w-])(?:bg|text|border(?:-[xytrbse])?|from|via|to|ring|ring-offset|fill|stroke|outline|divide|placeholder|caret|accent|decoration|shadow)-(?:white|black)(?![\w-])/g,
  // The keywords as a colour's value: in a stylesheet, a style object or an SVG attribute.
  /(?:colou?r|background|fill|stroke|border|outline|shadow)[\w-]*["']?\s*[:=]\s*\{?\s*["'`]?[^;{}"'`<>\n]*?(?<![\w-])(?:white|black)(?![\w-])/gi,
];

type ColourFinding = { readonly line: number; readonly text: string };

type TextRange = { readonly start: number; readonly end: number };

export function isColourFile(path: string): boolean {
  return (SCRIPT_FILE.test(path) || STYLE_FILE.test(path)) && !SKIPPED_FILE.test(path);
}

export function isExceptedFile(path: string, exception: ColourException): boolean {
  return exception.path.endsWith("/") ? path.startsWith(exception.path) : path === exception.path;
}

function listScriptComments(path: string, source: string): TextRange[] {
  const file = ts.createSourceFile(path, source, ts.ScriptTarget.Latest);
  const comments = new Map<number, TextRange>();

  // Comments live only in the trivia before a token; JSX text has none, only content.
  const visit = (node: ts.Node): void => {
    const children = node.getChildren(file);
    children.forEach(visit);

    if (children.length === 0 && node.kind !== ts.SyntaxKind.JsxText) {
      for (const range of [
        ...(ts.getLeadingCommentRanges(source, node.pos) ?? []),
        ...(ts.getTrailingCommentRanges(source, node.pos) ?? []),
      ]) {
        comments.set(range.pos, { start: range.pos, end: range.end });
      }
    }
  };

  visit(file);
  return [...comments.values()];
}

function toCode(path: string, source: string): string {
  const comments = STYLE_FILE.test(path)
    ? [...source.matchAll(STYLE_COMMENT)].map(({ 0: text, index }) => ({
        start: index,
        end: index + text.length,
      }))
    : listScriptComments(path, source);

  // Blanked, not cut, so every finding keeps its line.
  return comments.reduce(
    (code, { start, end }) =>
      code.slice(0, start) + code.slice(start, end).replace(/[^\n]/g, " ") + code.slice(end),
    source,
  );
}

export function listColourFindings(path: string, source: string): ColourFinding[] {
  const code = toCode(path, source);
  const lineStarts = [0, ...[...code.matchAll(/\n/g)].map((match) => match.index + 1)];

  return WHITE_OR_BLACK.flatMap((pattern) => [...code.matchAll(pattern)])
    .sort((first, second) => first.index - second.index)
    .map(({ 0: text, index }) => ({
      line: lineStarts.findLastIndex((start) => start <= index) + 1,
      text: text.trim(),
    }));
}

export function listColourProblems(
  sources: ReadonlyMap<string, string>,
  exceptions: readonly ColourException[] = COLOUR_EXCEPTIONS,
): string[] {
  const findings = [...sources]
    .filter(([path]) => isColourFile(path))
    .map(([path, source]) => ({ path, found: listColourFindings(path, source) }));

  const problems = findings
    .filter(({ path }) => !exceptions.some((exception) => isExceptedFile(path, exception)))
    .flatMap(({ path, found }) =>
      found.map(
        ({ line, text }) =>
          `${path}:${line} has "${text}", a white or black. Use a token of the theme; only printed paper is white (${UI_RULES}).`,
      ),
    );

  const unused = exceptions
    .filter(
      (exception) =>
        !findings.some(({ path, found }) => found.length > 0 && isExceptedFile(path, exception)),
    )
    .map(
      ({ path }) =>
        `${EXCEPTIONS_FILE}: ${path} holds no white or black any more: take it off the list.`,
    );

  return [...problems, ...unused];
}

export function listRepositoryColourProblems(): string[] {
  const listed = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], {
    encoding: "utf8",
  });

  const paths = listed.split("\n").filter((path) => isColourFile(path) && existsSync(path));

  return listColourProblems(new Map(paths.map((path) => [path, readFileSync(path, "utf8")])));
}

if (import.meta.main) {
  const problems = listRepositoryColourProblems();

  if (problems.length > 0) {
    process.stderr.write(
      `${problems.join("\n")}\n\nTake the colour from the theme's tokens, or for printed paper add the file to ${EXCEPTIONS_FILE} with its reason.\n`,
    );

    process.exit(1);
  }

  process.stdout.write("No white or black in the code.\n");
}
