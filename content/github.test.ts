// Checks the GitHub data on the project cards, with fetch stubbed so no test reaches the network.
import assert from "node:assert/strict";
import { test } from "node:test";
import { LinkKind } from "./constants";
import { ProjectUrl } from "./facts";
import { findRepoStats, type RepoStats, toDisplayDate } from "./github";
import { messagesEn } from "./messages-en";
import { messagesSo } from "./messages-so";
import type { LinkInput } from "./schema";

type FetchCall = { readonly url: string; readonly init: RequestInit | undefined };

type FetchRun = {
  readonly stats: RepoStats | null;
  readonly calls: readonly FetchCall[];
  readonly warnings: readonly string[];
};

const TOKEN_VARIABLE = "GITHUB_TOKEN";
const TEST_TOKEN = "test-token-never-logged";
const PUSHED_AT = "2026-12-04T08:00:00Z";
const SITS_API_URL = "https://api.github.com/repos/injineerdaacad/sits";
const NOT_FOUND = 404;
const SITS_LINKS: readonly LinkInput[] = [
  { kind: LinkKind.live, label: "Live", href: ProjectUrl.sitsLive },
  { kind: LinkKind.code, label: "Code", href: ProjectUrl.sitsCode },
];

// GitHub's answer carries many more fields; the parser must ignore them.
function buildRepoBody(stars: number): string {
  return `{"full_name":"injineerdaacad/sits","stargazers_count":${stars},"pushed_at":"${PUSHED_AT}"}`;
}

function updateToken(token: string | undefined): void {
  if (token === undefined) {
    Reflect.deleteProperty(process.env, TOKEN_VARIABLE);
  } else {
    process.env[TOKEN_VARIABLE] = token;
  }
}

async function runWithFetch(
  respond: () => Promise<Response>,
  token?: string,
  links: readonly LinkInput[] = SITS_LINKS,
): Promise<FetchRun> {
  const calls: FetchCall[] = [];
  const warnings: string[] = [];
  const originalFetch = globalThis.fetch;
  const originalEmitWarning = process.emitWarning;
  const originalToken = process.env[TOKEN_VARIABLE];

  globalThis.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    calls.push({ url: String(input), init });
    return respond();
  };
  process.emitWarning = (warning: string | Error) => {
    warnings.push(String(warning));
  };
  updateToken(token);

  try {
    return { stats: await findRepoStats(links), calls, warnings };
  } finally {
    globalThis.fetch = originalFetch;
    process.emitWarning = originalEmitWarning;
    updateToken(originalToken);
  }
}

function getHeaders(run: FetchRun): Headers {
  return new Headers(run.calls[0]?.init?.headers);
}

test("a good answer gives the stars and the last push, asked once", async () => {
  const run = await runWithFetch(async () => new Response(buildRepoBody(3)));

  assert.deepEqual(run.stats, { stars: 3, pushedAt: new Date(PUSHED_AT) });
  assert.equal(run.calls.length, 1);
  assert.equal(run.calls[0]?.url, SITS_API_URL);
  assert.equal(getHeaders(run).get("accept"), "application/vnd.github+json");
  assert.equal(getHeaders(run).get("x-github-api-version"), "2022-11-28");
  assert.ok(run.calls[0]?.init?.signal instanceof AbortSignal);
  assert.deepEqual(run.warnings, []);
});

test("no stars leaves the star out but keeps the date", async () => {
  const run = await runWithFetch(async () => new Response(buildRepoBody(0)));

  assert.deepEqual(run.stats, { stars: null, pushedAt: new Date(PUSHED_AT) });
});

test("a 404 from a private repo shows nothing and warns with the repo and status", async () => {
  const run = await runWithFetch(async () => new Response("{}", { status: NOT_FOUND }));

  assert.equal(run.stats, null);
  assert.deepEqual(run.warnings, ["No GitHub data for injineerdaacad/sits: 404"]);
});

test("a timeout shows nothing", async () => {
  const run = await runWithFetch(async () => {
    throw new DOMException("The operation timed out.", "TimeoutError");
  });

  assert.equal(run.stats, null);
  assert.deepEqual(run.warnings, ["No GitHub data for injineerdaacad/sits: TimeoutError"]);
});

test("a network error shows nothing", async () => {
  const run = await runWithFetch(async () => {
    throw new TypeError("fetch failed");
  });

  assert.equal(run.stats, null);
  assert.equal(run.warnings.length, 1);
});

test("a body that isn't GitHub's shape shows nothing and isn't logged", async () => {
  const wrongShape = await runWithFetch(
    async () => new Response('{"stargazers_count":"many","pushed_at":"yesterday"}'),
  );
  const notJson = await runWithFetch(async () => new Response("<html>secret page</html>"));

  assert.equal(wrongShape.stats, null);
  assert.equal(notJson.stats, null);
  assert.ok([...wrongShape.warnings, ...notJson.warnings].every((line) => !line.includes("many")));
  assert.ok(notJson.warnings.every((line) => !line.includes("secret")));
});

test("the token is sent only when it's set, and never logged", async () => {
  const withoutToken = await runWithFetch(async () => new Response(buildRepoBody(1)));
  const withToken = await runWithFetch(async () => new Response(buildRepoBody(1)), TEST_TOKEN);
  const emptyToken = await runWithFetch(async () => new Response(buildRepoBody(1)), "");
  const failedWithToken = await runWithFetch(
    async () => new Response("{}", { status: NOT_FOUND }),
    TEST_TOKEN,
  );

  assert.equal(getHeaders(withoutToken).has("authorization"), false);
  assert.equal(getHeaders(emptyToken).has("authorization"), false);
  assert.equal(getHeaders(withToken).get("authorization"), `Bearer ${TEST_TOKEN}`);
  assert.ok(failedWithToken.warnings.every((line) => !line.includes(TEST_TOKEN)));
});

test("a project with no GitHub code link asks nothing", async () => {
  const liveOnly = await runWithFetch(async () => new Response(buildRepoBody(1)), undefined, [
    { kind: LinkKind.live, label: "Live", href: ProjectUrl.sitsLive },
  ]);
  const notGitHub = await runWithFetch(async () => new Response(buildRepoBody(1)), undefined, [
    { kind: LinkKind.code, label: "Code", href: ProjectUrl.sitsLive },
  ]);
  const notUrl = await runWithFetch(async () => new Response(buildRepoBody(1)), undefined, [
    { kind: LinkKind.code, label: "Code", href: "sits" },
  ]);

  assert.deepEqual([liveOnly.stats, notGitHub.stats, notUrl.stats], [null, null, null]);
  assert.equal(liveOnly.calls.length + notGitHub.calls.length + notUrl.calls.length, 0);
});

test("the date reads DD-Mon-YYYY in each language, by Mogadishu's clock", () => {
  assert.equal(toDisplayDate(new Date(PUSHED_AT), messagesEn.months), "04-Dec-2026");
  assert.equal(toDisplayDate(new Date(PUSHED_AT), messagesSo.months), "04-Diseembar-2026");
  assert.equal(toDisplayDate(new Date("2026-12-04T22:30:00Z"), messagesEn.months), "05-Dec-2026");
});
