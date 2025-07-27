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
