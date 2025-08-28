// backend/src/infrastructure/http/controllers/Risk.controller.ts
import { Request, Response, NextFunction } from "express";
import { GetRiskScoreUseCase } from "../../../application/risk/GetRiskScore.usecase";
import { z } from "zod";
import type { RiskInput } from "../../../domain/risk/RiskScorer.port";

const RiskInputSchema = z.object({
  seed: z.number().int().optional(),
  income: z.number().nonnegative().optional(),
  city: z.string().min(1).optional(),
  leaseType: z.enum(["monthly", "yearly"]).optional(),
}).strict();


function stripUndefined<T extends object>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined)
  ) as T;
}

export class RiskController {
  constructor(private readonly getRiskScore: GetRiskScoreUseCase) {}

  // POST /risk/score
  score = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = RiskInputSchema.parse(req.body ?? {});
      const input: RiskInput = stripUndefined(parsed); 
      const result = await this.getRiskScore.execute(input);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  };
}
