import assert from "node:assert/strict";
import { test } from "node:test";
import { createContent, type ContentSource, type RawDocument } from "./core.ts";

const doc = (slug: string, frontmatter = {}, markdown = ""): RawDocument => ({
  slug,
  file: `content/${slug}.mdx`,
  frontmatter: {
    title: slug,
    excerpt: "About it",
    date: "2024-01-01",
    published: true,
    ...frontmatter,
  },
  markdown,
});

const content = (...docs: RawDocument[]) => {
  const source: ContentSource = () => docs;
  return createContent(source);
};

test("lists published blog posts, newest first, with their address", () => {
  const { list } = content(
    doc("old", { date: "2023-01-01" }),
    doc("draft", { published: false }),
    doc("new", { date: "2025-01-01" }),
  );

  assert.deepEqual(
    list("blog").map((post) => post.href),
    ["/blogs/new", "/blogs/old"],
  );
});

test("lists projects by hand-picked order and hides the ordering fields", () => {
  const { list } = content(
    doc("second", { order: 2, date: "2026-01-01" }),
    doc("first", { order: 1 }),
  );

  const projects = list("project");

  assert.deepEqual(
    projects.map((project) => project.slug),
    ["first", "second"],
  );
  assert.equal("order" in projects[0], false);
  assert.equal("published" in projects[0], false);
});

test("gets one entry with headings whose anchors match the rendered page", () => {
  const markdown = [
    "## What is `react-scan`?",
    "### **Diseño** y [enlaces](https://example.com)",
    "```bash",
    "## not a heading",
    "```",
    "## Conclusion",
    "## Conclusion",
  ].join("\n");

  const post = content(doc("a", {}, markdown)).get("blog", "a");

  assert.deepEqual(post.headings, [
    { depth: 2, anchor: "what-is-react-scan", text: "What is react-scan?" },
    { depth: 3, anchor: "diseño-y-enlaces", text: "Diseño y enlaces" },
    { depth: 2, anchor: "conclusion", text: "Conclusion" },
    { depth: 2, anchor: "conclusion-1", text: "Conclusion" },
  ]);
  assert.equal(post.markdown, markdown);
  assert.equal(post.readingTime.words > 0, true);
});

test("refuses unknown and unpublished slugs", () => {
  const { get } = content(doc("draft", { published: false }));

  assert.throws(() => get("blog", "draft"), /blog\/draft: not found/);
  assert.throws(() => get("blog", "missing"), /blog\/missing: not found/);
});

test("names the file and field when frontmatter is invalid", () => {
  const fails = (frontmatter: object, message: RegExp) =>
    assert.throws(
      () => content(doc("a", frontmatter)).list("project"),
      message,
    );

  fails({ title: undefined }, /content\/a\.mdx: "title"/);
  fails({ excerpt: 3 }, /content\/a\.mdx: "excerpt"/);
  // An unquoted YAML date arrives as a Date object.
  fails({ date: new Date("2024-01-01") }, /content\/a\.mdx: "date"/);
  fails({ date: "01/02/2024" }, /content\/a\.mdx: "date"/);
  fails({ tools: "React" }, /content\/a\.mdx: "tools"/);
  fails({ order: "1" }, /content\/a\.mdx: "order"/);
  fails({ githubURL: 1 }, /content\/a\.mdx: "githubURL"/);
});

test("needs no date on a standalone page", () => {
  const { list } = content(doc("about", { date: undefined }));

  assert.equal(list("page")[0].href, "/about");
});

// Expected anchors are what rehype-slug puts on the rendered heading.
test("reads headings the way the renderer parses Markdown", () => {
  const markdown = [
    "## _very_ fast",
    "## The `[a](b)` syntax",
    "## Closed ##",
    "## Use `a * b`",
    "  ## Indented",
    "> ## Quoted",
    "Underlined",
    "----------",
    "## A &amp; B",
    "~~~",
    "## not a heading",
    "~~~",
  ].join("\n");

  const { headings } = content(doc("a", {}, markdown)).get("blog", "a");

  assert.deepEqual(
    headings.map(({ anchor, text }) => [anchor, text]),
    [
      ["very-fast", "very fast"],
      ["the-ab-syntax", "The [a](b) syntax"],
      ["closed", "Closed"],
      ["use-a--b", "Use a * b"],
      ["indented", "Indented"],
      ["quoted", "Quoted"],
      ["underlined", "Underlined"],
      ["a--b", "A & B"],
    ],
  );
});

test("rejects a missing or non-boolean published flag", () => {
  for (const published of ["true", undefined])
    assert.throws(
      () => content(doc("a", { published })).list("blog"),
      /content\/a\.mdx: "published"/,
    );
});

test("ignores a stray order outside projects", () => {
  const { list } = content(
    doc("old", { date: "2023-01-01", order: 1 }),
    doc("new", { date: "2025-01-01", order: 2 }),
  );

  assert.deepEqual(
    list("blog").map((post) => post.slug),
    ["new", "old"],
  );
});

test("rejects impossible dates and a NaN order", () => {
  const list = (frontmatter: object) => () =>
    content(doc("a", frontmatter)).list("project");

  assert.throws(list({ date: "2024-13-45" }), /"date"/);
  assert.throws(list({ date: "2023-02-29" }), /"date"/);
  assert.throws(list({ order: NaN }), /"order"/);
});
