import { Router } from "express";
import { RiskController } from "../controllers/Risk.controller";
import { makeRiskScorerAsync } from "../../risk/RiskScorer.factory";
import { GetRiskScoreUseCase } from "../../../application/risk/GetRiskScore.usecase";

const router = Router();

let controller: RiskController | null = null;

async function getController(): Promise<RiskController> {
  if (controller) return controller;

  const scorer = await makeRiskScorerAsync();
  const usecase = new GetRiskScoreUseCase(scorer);
  controller = new RiskController(usecase);

  return controller;
}

// POST /risk/score
router.post("/score", async (req, res, next) => {
  try {
    const c = await getController();
    return c.score(req, res, next);
  } catch (err) {
    next(err);
  }
});

export default router;
