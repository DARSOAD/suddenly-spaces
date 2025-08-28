import type { RiskInput, RiskScore, RiskScorer } from "../../domain/risk/RiskScorer.port";

// Simple PRNG from a seed (32-bit int). 
function mulberry32(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export class RandomRiskScorer implements RiskScorer {
  async score(input: RiskInput): Promise<RiskScore> {
    let rnd: () => number;

    if (typeof input.seed === "number" && Number.isFinite(input.seed)) {
      const seeded = mulberry32(input.seed);
      rnd = () => seeded();
    } else {
      rnd = Math.random;
    }

    // Placeholder: random score
    const score = Math.round(rnd() * 100);

    const result: RiskScore = {
      score,
      scale: "0-100",
      version: "v1",
    };
    return result;
  }
}
