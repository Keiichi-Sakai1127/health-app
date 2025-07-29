import express, { Request, Response } from "express";
import { GetAchievementRateParam } from "../type/achievementRate";
import { getAchievementRate } from "./achievementRateService";

const router = express.Router();

router.get("/", async (request: Request, response: Response) => {
  // 達成率を取得する
  await getAchievementRate(request.query as GetAchievementRateParam)
    .then((result) => {
      response.send(result);
    })
    .catch((error) => {
      response.status(500).send(error);
    });
});

export default router;
