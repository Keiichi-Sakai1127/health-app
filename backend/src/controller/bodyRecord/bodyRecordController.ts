import express, { Request, Response } from "express";
import { GetBodyRecorsdParam } from "../type/bodyRecord";
import { getBodyRecords } from "./bodyRecordService";

const router = express.Router();

router.get("/", async (request: Request, response: Response) => {
  // 身体記録一覧データを取得する
  await getBodyRecords(request.query as GetBodyRecorsdParam)
    .then((result) => {
      response.send(result);
    })
    .catch((error) => {
      response.status(500).send(error);
    });
});

export default router;
