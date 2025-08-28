import type { RiskScorer } from "../../domain/risk/RiskScorer.port";

type Provider = () => RiskScorer;

class RiskScorerRegistry {
  private providers = new Map<string, Provider>();

  register(name: string, provider: Provider) {
    if (!name) throw new Error("RiskScorer name is required");
    this.providers.set(name.toLowerCase(), provider);
  }

  has(name: string) {
    return this.providers.has(name.toLowerCase());
  }

  resolve(name: string): RiskScorer {
    const key = name.toLowerCase();
    const prov = this.providers.get(key);
    if (!prov) {
      const known = Array.from(this.providers.keys()).join(", ") || "(none)";
      throw new Error(`RiskScorer "${name}" not found. Known: ${known}`);
    }
    return prov();
  }

  list(): string[] {
    return Array.from(this.providers.keys());
  }
}

// Singleton
export const riskScorerRegistry = new RiskScorerRegistry();
export type { Provider as RiskScorerProvider };
