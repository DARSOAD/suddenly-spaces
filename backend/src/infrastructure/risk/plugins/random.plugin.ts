import { riskScorerRegistry } from "../RiskScorer.registry";
import { RandomRiskScorer } from "../RandomRiskScorer.adapter";

function provider() {
  return new RandomRiskScorer();
}

// register plugin
riskScorerRegistry.register("random", provider);

// to avoid re-registering if this file is imported multiple times
export const RANDOM_PLUGIN_LOADED = true;
