import assert from "node:assert/strict";
import test from "node:test";
import { slugifyTitle } from "../src/slugify.ts";

test("slugifyTitle produces lowercase hyphen-separated slugs", () => {
  assert.equal(slugifyTitle("  Hello, World! 2026  "), "hello-world-2026");
  assert.equal(slugifyTitle("Night Shift   Demo"), "night-shift-demo");
});
