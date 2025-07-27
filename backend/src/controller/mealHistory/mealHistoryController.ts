import express, { Request, Response } from "express";
import { GetMealHistorysParam } from "../type/mealHistory";
import { getMealHistorys } from "./mealHistoryService";

const router = express.Router();

router.get("/", async (request: Request, response: Response) => {
  // 食事履歴一覧データを取得する
  await getMealHistorys(request.query as GetMealHistorysParam)
    .then((result) => {
      response.send(result);
    })
    .catch((error) => {
      response.status(500).send(error);
    });
});

export default router;
