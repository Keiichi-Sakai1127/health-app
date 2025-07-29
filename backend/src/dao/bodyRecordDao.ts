import { Prisma } from "@prisma/client";

/**
 * ユーザーIDに紐づく身体記録一覧を取得する
 * @param prisma Prismaトランザクション
 * @param userId ユーザーID
 * @returns 身体記録一覧
 */
export const findBodyRecordDatasByUserId = async (prisma: Prisma.TransactionClient, userId: number) => {
  const bodyRecordDatas = await prisma.body_record.findMany({
    where: { user_id: userId },
    orderBy: [{ register_date: "asc" }],
  });
  return bodyRecordDatas;
};

/**
 * 指定範囲の食事履歴一覧を取得する
 * @param prisma Prismaトランザクション
 * @param userId ユーザーID
 * @param from 日付範囲(from)
 * @param to 日付範囲(to)
 * @returns 食事履歴一覧
 */
export const findBodyRecordDatasBetweenDate = async (
  prisma: Prisma.TransactionClient,
  userId: number,
  from: Date,
  to: Date
) => {
  const bodyRecordDatas = await prisma.body_record.findMany({
    where: { user_id: userId, register_date: { gte: from, lt: to } },
    orderBy: [{ register_date: "asc" }],
  });
  return bodyRecordDatas;
};
