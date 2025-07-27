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
