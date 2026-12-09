import assert from "node:assert/strict";
import { test } from "node:test";
import { structuredData } from "./structuredData.ts";

const entry = {
  title: "A title",
  description: "About it",
  image: "/a.jpg",
  href: "/blogs/a",
  date: "2024-01-01",
};
const site = { url: "https://example.com", author: "Site Owner" };

test("describes a post as a BlogPosting with its breadcrumb", () => {
  const [breadcrumb, posting] = structuredData("blog", entry, site);

  assert.deepEqual(
    (breadcrumb.itemListElement as { name: string; item: string }[]).map(
      ({ name, item }) => [name, item],
    ),
    [
      ["Home", "https://example.com"],
      ["Blog", "https://example.com/blogs"],
      ["A title", "https://example.com/blogs/a"],
    ],
  );
  assert.equal(posting["@type"], "BlogPosting");
  assert.equal(posting.image, "https://example.com/a.jpg");
  assert.equal(posting.datePublished, "2024-01-01");
});

test("gives a project only the breadcrumb", () => {
  const data = structuredData(
    "project",
    { ...entry, href: "/projects/a" },
    site,
  );

  assert.deepEqual(
    data.map((item) => item["@type"]),
    ["BreadcrumbList"],
  );
});
