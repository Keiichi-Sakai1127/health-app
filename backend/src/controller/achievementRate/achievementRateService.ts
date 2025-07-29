import { PrismaClient } from "@prisma/client";
import Decimal from "decimal.js";
import { GetAchievementRateParam, GetAchievementRateResponse } from "../type/achievementRate";
import { getJpDate } from "../../common/util";
import { MEAL_CATEGORY } from "../../common/constant";
import { findMealHistoryDatasBetweenDate } from "../../dao/mealHistoryDao";
import { findBodyRecordDatasBetweenDate } from "../../dao/bodyRecordDao";

const prismaClient = new PrismaClient();

/**
 * 食事履歴一覧データを取得する
 * @param params 食事履歴一覧データ取得パラメータ
 * @returns 食事履歴一覧レスポンス
 */
export const getAchievementRate = async (params: GetAchievementRateParam) => {
  return await prismaClient.$transaction(async (prisma) => {
    try {
      // TODO 本来は現在日付を取得するが、現在日付の食事履歴データは用意できない為、固定の日付の達成率を取得する
      const workDate = "2025/7/21";
      const fromDate = getJpDate(workDate);
      const toDate = getJpDate(workDate);
      toDate.setDate(toDate.getDate() + 1);
      // 指定日付の食事履歴データを取得する
      const mealHistoryDatas = await findMealHistoryDatasBetweenDate(prisma, Number(params.userId), fromDate, toDate);
      // 指定日付の身体記録データを取得する
      const bodyRecordDatas = await findBodyRecordDatasBetweenDate(prisma, Number(params.userId), fromDate, toDate);
      // 達成率を計算
      const achievementRate = calcAchievementRate(mealHistoryDatas, bodyRecordDatas);
      const response: GetAchievementRateResponse = { date: fromDate, achievementRate: achievementRate };
      return response;
    } catch (error) {
      throw error;
    }
  });
};

/**
 * 食事履歴データと身体記録データを参照し、達成するべき項目と達成数を抽出し、達成率を計算する
 * @param mealHistoryDatas 食事履歴データ
 * @param bodyRecordDatas 身体記録データ
 * @returns 達成率
 */
const calcAchievementRate = (mealHistoryDatas: any, bodyRecordDatas: any) => {
  const achievementItems: boolean[] = [];
  // 食事履歴に朝食、ランチ、ディナーを登録済みであるかを確認（登録済みであれば true をpush）
  achievementItems.push(
    mealHistoryDatas.find((data: { category: number }) => data.category === MEAL_CATEGORY.MORNING) ? true : false
  );
  achievementItems.push(
    mealHistoryDatas.find((data: { category: number }) => data.category === MEAL_CATEGORY.LUNCH) ? true : false
  );
  achievementItems.push(
    mealHistoryDatas.find((data: { category: number }) => data.category === MEAL_CATEGORY.DINNER) ? true : false
  );
  // 体重を記録済みであるかを確認（記録済みであれば true をpush）
  achievementItems.push(bodyRecordDatas.length ? true : false);

  // 達成した項目数
  const achievementCount = achievementItems.filter((achievementItem) => achievementItem === true).length;
  // 達成するべき項目数
  const achievementItemCount = achievementItems.length;
  // 達成した項目数 / 達成するべき項目数 = 達成率
  const achievementRate = new Decimal(achievementCount).dividedBy(achievementItemCount);
  return achievementRate;
};
