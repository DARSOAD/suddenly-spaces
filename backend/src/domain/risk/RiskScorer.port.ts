/** Inputs for the risk scoring calculation.
 *  Maintain this in sync with application/risk/GetRiskScore.usecase.ts
 */
export type RiskInput = {
    seed?: number | undefined;                     
    income?: number | undefined;                   
    city?: string | undefined;                     
    leaseType?: "monthly" | "yearly";  
    
  };
  
  /** Answer from the risk scoring calculation. */
  export type RiskScore = {
    score: number;     // 0..100
    scale: "0-100";    // scale used
    version: "v1";     // version of the scoring algorithm
  };
  
  /** Port interface for risk scoring plugins. */
  export interface RiskScorer {
    score(input: RiskInput): Promise<RiskScore>;
  }
  