import assert from "node:assert/strict";
import { test } from "node:test";
import { toScrollPercentage } from "./scroll.ts";

test("tells how far down the page the reader is", () => {
  assert.equal(toScrollPercentage(250, 1500, 500), 25);
});

test("is zero on a page too short to scroll", () => {
  assert.equal(toScrollPercentage(0, 500, 500), 0);
});
