import type { RiskScorer, RiskInput, RiskScore } from "../../domain/risk/RiskScorer.port";

export class GetRiskScoreUseCase {
  constructor(private readonly scorer: RiskScorer) {}

  async execute(input: RiskInput): Promise<RiskScore> {
    return this.scorer.score(input);
  }
}
