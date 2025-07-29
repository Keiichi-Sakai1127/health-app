import { Prisma } from "@prisma/client";

/**
 * ユーザーIDに紐づく食事履歴一覧を取得する
 * @param prisma Prismaトランザクション
 * @param userId ユーザーID
 * @returns 食事履歴一覧
 */
export const findMealHistoryDatasByUserId = async (prisma: Prisma.TransactionClient, userId: number) => {
  const mealHistoryDatas = await prisma.meal_history.findMany({
    where: { user_id: userId },
    orderBy: [{ register_date: "desc" }],
  });
  return mealHistoryDatas;
};

/**
 * 指定範囲の食事履歴一覧を取得する
 * @param prisma Prismaトランザクション
 * @param userId ユーザーID
 * @param from 範囲日付(from)
 * @param to 範囲日付(to)
 * @returns 食事履歴一覧
 */
export const findMealHistoryDatasBetweenDate = async (
  prisma: Prisma.TransactionClient,
  userId: number,
  from: Date,
  to: Date
) => {
  const mealHistoryDatas = await prisma.meal_history.findMany({
    where: { user_id: userId, register_date: { gte: from, lt: to } },
    orderBy: [{ register_date: "desc" }],
  });
  return mealHistoryDatas;
};
