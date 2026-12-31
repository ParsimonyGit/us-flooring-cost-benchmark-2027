import test from "node:test";
import assert from "node:assert/strict";
import { BENCHMARK, calculateFlooringTco } from "../src/index.mjs";

test("dataset contains all 40 US metros and 5 flooring materials", () => {
  assert.equal(BENCHMARK.metros.length, 40);
  assert.equal(BENCHMARK.materials.length, 5);
});

test("25-year TCO favors 1-cycle waterproof hybrid hardwood over 3-cycle LVP in high-labor metros", () => {
  const hybrid = calculateFlooringTco("san-jose-ca", "hybrid-hardwood", { sqft: 1500, years: 25 });
  const lvp = calculateFlooringTco("san-jose-ca", "lvp", { sqft: 1500, years: 25 });
  assert.equal(hybrid.installCycles, 1);
  assert.equal(lvp.installCycles, 3);
  assert.ok(hybrid.totalTcoUsd < lvp.totalTcoUsd);
});
