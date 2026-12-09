import assert from "node:assert/strict";
import { test } from "node:test";
import { createContent, type RawDocument } from "./core.ts";
import { createEntryResolution } from "./entryResolution.ts";

const doc = (slug: string, frontmatter = {}): RawDocument => ({
  slug,
  file: `content/${slug}.mdx`,
  frontmatter: {
    title: "A title",
    excerpt: "An excerpt",
    date: "2024-01-01",
    published: true,
    ...frontmatter,
  },
  markdown: "",
});

const resolution = (...docs: RawDocument[]) =>
  createEntryResolution(createContent(() => docs));

test("prerenders one slug per published entry", () => {
  const { staticParams } = resolution(
    doc("old", { date: "2023-01-01" }),
    doc("draft", { published: false }),
    doc("new", { date: "2025-01-01" }),
  );

  assert.deepEqual(staticParams("blog"), [{ slug: "new" }, { slug: "old" }]);
});

test("describes a post for search engines and link previews", () => {
  const { pageData } = resolution(
    doc("a", { image: "/a.png", keywords: "one, two" }),
  );

  assert.deepEqual(pageData("blog", "a"), {
    data: {
      title: "A title",
      description: "An excerpt",
      image: "/a.png",
      keywords: "one, two",
      published: "2024-01-01",
    },
    path: "/blogs/a",
  });
});

test("puts a project under its own address", () => {
  assert.equal(
    resolution(doc("a")).pageData("project", "a").path,
    "/projects/a",
  );
});

test("describes no draft or unknown slug", () => {
  const { pageData } = resolution(doc("draft", { published: false }));

  assert.throws(() => pageData("blog", "draft"), /blog\/draft: not found/);
  assert.throws(() => pageData("project", "nope"), /project\/nope: not found/);
});

test("prefers the search description over the excerpt", () => {
  const { pageData } = resolution(doc("a", { description: "Short text" }));

  assert.equal(pageData("blog", "a").data.description, "Short text");
});

test("draws a share image for an entry without one", () => {
  const { pageData } = resolution(doc("a"));

  assert.equal(pageData("project", "a").data.image, "/og/project/a");
});
