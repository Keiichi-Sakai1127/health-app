import Decimal from "decimal.js";

export type GetAchievementRateParam = {
  userId: string;
};

export type GetAchievementRateResponse = {
  date: Date;
  achievementRate: Decimal;
};
