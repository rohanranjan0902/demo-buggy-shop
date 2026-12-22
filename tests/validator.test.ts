import assert from "node:assert/strict";
import test from "node:test";
import { isValidEmail, parseUserSettings } from "../src/validator.ts";

test("isValidEmail accepts standard and plus-tagged email addresses", () => {
  assert.equal(isValidEmail("alex@example.com"), true);
  assert.equal(isValidEmail("alex+alerts@sub.example.co"), true);
  assert.equal(isValidEmail("not-an-email"), false);
});

test("parseUserSettings handles invalid JSON without empty catch block", () => {
  const result = parseUserSettings("invalid-json");
  assert.deepEqual(result, {});
});
