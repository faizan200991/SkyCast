import assert from "node:assert/strict";
import test from "node:test";
import { normalizeCitySearch } from "./citySearch.mjs";

test("rejects empty and whitespace-only city searches", () => {
  assert.equal(normalizeCitySearch("", false), "");
  assert.equal(normalizeCitySearch("   ", false), "");
});

test("trims leading and trailing whitespace from city names", () => {
  assert.equal(normalizeCitySearch("  San Francisco  ", false), "San Francisco");
});

test("rejects submissions while a search is loading", () => {
  assert.equal(normalizeCitySearch("London", true), "");
});
