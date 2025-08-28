import type { RiskScorer } from "../../domain/risk/RiskScorer.port";
import { riskScorerRegistry } from "./RiskScorer.registry";

/**
 * Loads plugins declared via ENV and resolves the implementation by name.
 * No edits are required to add new algorithms:
 * - Create a new plugin: backend/src/infrastructure/risk/plugins/myAlgorithm.plugin.ts
 * - Add its path to RISK_PLUGINS (comma-separated)
 * - Select it with RISK_MODE
 *
 * ENV:
 *   RISK_PLUGINS = ./plugins/random.plugin, ./plugins/external.plugin
 *   RISK_MODE    = random | external | <whatever-you-registered>
 */

let pluginsLoaded = false;

async function loadPluginsOnce() {
  if (pluginsLoaded) return;

  const raw = process.env.RISK_PLUGINS?.trim();
  const list = raw
    ? raw.split(",").map(s => s.trim()).filter(Boolean)
    : ["./plugins/random.plugin"]; // default

  await Promise.all(
    list.map(async (rel) => {
      // @ts-ignore: dynamic import string
      await import(/* @vite-ignore */ rel);
    })
  );

  pluginsLoaded = true;
}

export async function makeRiskScorerAsync(): Promise<RiskScorer> {
  await loadPluginsOnce();

  const mode = (process.env.RISK_MODE ?? "random").toLowerCase();

  if (!riskScorerRegistry.has(mode)) {
    const known = riskScorerRegistry.list().join(", ") || "(none)";
    throw new Error(`RISK_MODE="${mode}" not registered. Known: ${known}`);
  }
  return riskScorerRegistry.resolve(mode);
}

export function makeRiskScorerSync(): RiskScorer {
  if (!pluginsLoaded) {
    throw new Error("Plugins not loaded yet. Use makeRiskScorerAsync() or load plugins first.");
  }
  const mode = (process.env.RISK_MODE ?? "random").toLowerCase();
  return riskScorerRegistry.resolve(mode);
}
