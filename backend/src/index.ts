import express, { Request, Response } from "express";
import dotenv from "dotenv";
import bodyRecortController from "./controller/bodyRecord/bodyRecordController";
import mealHistoryController from "./controller/mealHistory/mealHistoryController";
import achievementRateController from "./controller/achievementRate/achievementRateController";

dotenv.config();
const app = express();

const PORT = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS設定
app.use((request, response, next) => {
  response.header("Access-Control-Allow-Origin", "*");
  response.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  response.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  next();
});

// ルーティング
app.use("/body_record", bodyRecortController);
app.use("/meal_history", mealHistoryController);
app.use("/achievement_rate", achievementRateController);

app
  .listen(PORT, () => {
    console.log("Server running at PORT: ", PORT);
  })
  .on("error", (error) => {
    throw new Error(error.message);
  });
