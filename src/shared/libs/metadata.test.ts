import assert from "node:assert/strict";
import { test } from "node:test";
import { buildMetadata } from "./metadata.ts";

const page = {
  title: "About",
  description: "Who I am",
  image: "/a.jpg",
  keywords: "about",
};

test("adds the owner's name to the title once", () => {
  assert.deepEqual(buildMetadata(page, "/about").title, {
    absolute: "About - Victor Rosario",
  });
  assert.deepEqual(
    buildMetadata({ ...page, title: "Victor Rosario - Engineer" }, "/").title,
    { absolute: "Victor Rosario - Engineer" },
  );
});

test("gives link previews their own title, text and image", () => {
  assert.deepEqual(buildMetadata(page, "/about").twitter, {
    card: "summary_large_image",
    title: "About - Victor Rosario",
    description: "Who I am",
    images: ["/a.jpg"],
  });
});

test("marks a dated page as an article", () => {
  const { openGraph } = buildMetadata(
    { ...page, published: "2024-01-01" },
    "/blogs/a",
  );

  assert.equal((openGraph as { type: string }).type, "article");
  assert.equal(
    (openGraph as { publishedTime: string }).publishedTime,
    "2024-01-01",
  );
});
