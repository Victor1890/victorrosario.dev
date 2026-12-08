import assert from "node:assert/strict";
import { test } from "node:test";
import { createGitHubClient, GitHubUnavailable } from "./githubClient.ts";

const client = (answer: () => Response, token?: string) => {
  const calls: { url: string; headers: Headers }[] = [];
  const github = createGitHubClient({
    user: "someone",
    token,
    fetch: async (url, init) => {
      calls.push({ url: String(url), headers: new Headers(init?.headers) });
      return answer();
    },
  });
  return { github, calls };
};

const unavailable = (message: RegExp) => (error: unknown) =>
  error instanceof GitHubUnavailable && message.test(error.message);

test("reads the user's profile, sending the token when there is one", async () => {
  const { github, calls } = client(() => Response.json({ followers: 7 }), "t");

  assert.equal((await github.profile()).followers, 7);
  assert.equal(calls[0].url, "https://api.github.com/users/someone");
  assert.equal(calls[0].headers.get("authorization"), "token t");
});

test("reports a rate limit", async () => {
  for (const response of [
    new Response("{}", { status: 429 }),
    new Response("{}", {
      status: 403,
      headers: { "x-ratelimit-remaining": "0" },
    }),
  ]) {
    const { github } = client(() => response);

    await assert.rejects(github.repos(), unavailable(/rate limit/));
  }
});

test("reports other failures", async () => {
  const failing = client(() => new Response("{}", { status: 500 }));
  const offline = client(() => {
    throw new TypeError("fetch failed");
  });

  await assert.rejects(failing.github.repos(), unavailable(/500/));
  await assert.rejects(offline.github.profile(), unavailable(/unreachable/));
});

test("treats a GraphQL error as unavailable, even with status 200", async () => {
  const { github } = client(() =>
    Response.json({ errors: [{ message: "API rate limit exceeded" }] }),
  );

  await assert.rejects(
    github.contributions("2024-01-01", "2024-01-31"),
    unavailable(/API rate limit exceeded/),
  );
});
