import test from "node:test";
import assert from "node:assert/strict";

import { loadBest, saveBest } from "../src/logic/storage.js";

function fakeStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem(key) {
      return key in data ? data[key] : null;
    },
    setItem(key, value) {
      data[key] = String(value);
    },
  };
}

test("loadBest returns 0 for empty or garbage storage", () => {
  assert.equal(loadBest(fakeStorage()), 0);
  assert.equal(loadBest(fakeStorage({ tapDefenderBest: "not a number" })), 0);
});

test("saveBest keeps a higher score and ignores a lower one", () => {
  const storage = fakeStorage({ tapDefenderBest: "40" });
  assert.equal(saveBest(storage, 50), 50);
  assert.equal(saveBest(storage, 30), 50);
  assert.equal(loadBest(storage), 50);
});

test("loadBest and saveBest survive a storage that throws", () => {
  const storage = {
    getItem() {
      throw new Error("blocked");
    },
    setItem() {
      throw new Error("blocked");
    },
  };
  assert.equal(loadBest(storage), 0);
  assert.equal(saveBest(storage, 77), 77);
});
