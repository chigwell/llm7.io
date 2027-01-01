import test from "node:test";
import assert from "node:assert/strict";
import { compareCatalogueValues } from "../lib/models/catalogue-sort.js";

const sortedNames = (cards, order) =>
  [...cards].sort((a, b) => compareCatalogueValues(a, b, order)).map(card => card.name);

test("context sorts largest first and unknown context last", () => {
  assert.deepEqual(sortedNames([
    { name: "small", context: "8192" },
    { name: "unknown", context: "0" },
    { name: "large", context: "128000" },
    { name: "missing" },
  ], "context"), ["large", "small", "missing", "unknown"]);
});

test("stability sorts decimal rates numerically, highest first", () => {
  assert.deepEqual(sortedNames([
    { name: "lower", success: "0.9" },
    { name: "unknown", success: "-1" },
    { name: "higher", success: "0.95" },
    { name: "zero", success: "0" },
  ], "success"), ["higher", "lower", "zero", "unknown"]);
});

test("latency sorts fastest first and missing observations last", () => {
  assert.deepEqual(sortedNames([
    { name: "slow", latency: "1200.5" },
    { name: "unknown", latency: String(Number.MAX_SAFE_INTEGER) },
    { name: "fast", latency: "90.25" },
    { name: "missing" },
  ], "latency"), ["fast", "slow", "missing", "unknown"]);
});

test("updated sorts most recent instants first and invalid dates last", () => {
  assert.deepEqual(sortedNames([
    { name: "old", updated: "2026-01-01T00:00:00Z" },
    { name: "new", updated: "2026-02-01T00:30:00Z" },
    { name: "offset", updated: "2026-02-01T01:00:00+02:00" },
    { name: "unknown", updated: "not a date" },
  ], "updated"), ["new", "offset", "old", "unknown"]);
});

test("name sorting and ties use natural alphabetical order", () => {
  const cards = [
    { name: "model 10", context: "8192" },
    { name: "model 2", context: "8192" },
  ];
  assert.deepEqual(sortedNames(cards, "name"), ["model 2", "model 10"]);
  assert.deepEqual(sortedNames(cards, "context"), ["model 2", "model 10"]);
});
