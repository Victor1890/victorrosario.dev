import assert from "node:assert/strict";
import { test } from "node:test";
import { createContent } from "./core.ts";
import { createEntryResolution } from "./entryResolution.ts";
import { fsSource } from "./fs-source.ts";

// Reads src/content, so run from the repository root.
const resolution = createEntryResolution(createContent(fsSource), "Site Owner");

for (const kind of ["blog", "project"] as const)
  test(`every ${kind} slug in src/content resolves`, () => {
    const params = resolution.staticParams(kind);

    assert.notEqual(params.length, 0);
    for (const { slug } of params)
      assert.ok(resolution.pageData(kind, slug).data.title);
  });
