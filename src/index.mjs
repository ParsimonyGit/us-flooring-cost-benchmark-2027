import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
export const BENCHMARK = JSON.parse(
  readFileSync(resolve(__dirname, "../data/flooring-metros-2027.json"), "utf8"),
);

/**
 * Compute 25-year Total Cost of Ownership (USD) including tear-out & re-install cycles.
 * @param {string} metroSlug
 * @param {string} materialId
 * @param {{ sqft?: number, years?: number, wastePct?: number, tearOutPerSqftUsd?: number }} [opts]
 */
export function calculateFlooringTco(metroSlug, materialId, opts = {}) {
  const sqft = Math.max(100, Number(opts.sqft ?? 1500));
  const years = Math.max(1, Number(opts.years ?? 25));
  const wastePct = Number(opts.wastePct ?? 0.1);
  const tearOut = Number(opts.tearOutPerSqftUsd ?? 1.75);

  const metro = BENCHMARK.metros.find((m) => m.slug === metroSlug);
  const mat = BENCHMARK.materials.find((m) => m.id === materialId);
  if (!metro) throw new Error(`Unknown metro: ${metroSlug}`);
  if (!mat) throw new Error(`Unknown material: ${materialId}`);

  const cycles = Math.max(1, Math.ceil(years / mat.lifespanYears));
  const materialCost = sqft * (1 + wastePct) * mat.materialPerSqftUsd;
  const laborCost = sqft * metro.laborPerSqftUsd;
  const initialInstalledUsd = Math.round(materialCost + laborCost);
  const replacementCost = (cycles - 1) * (materialCost + laborCost + sqft * tearOut);
  const totalTcoUsd = Math.round(initialInstalledUsd + replacementCost);

  return {
    metro: `${metro.city}, ${metro.state}`,
    material: mat.name,
    sqft,
    years,
    installCycles: cycles,
    initialInstalledUsd,
    totalTcoUsd,
  };
}
