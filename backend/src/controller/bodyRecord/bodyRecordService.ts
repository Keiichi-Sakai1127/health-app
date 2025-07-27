import { Prisma, PrismaClient } from "@prisma/client";
import { BodyRecordData, GetBodyRecordsResponse, GetBodyRecorsdParam } from "@/controller/type/bodyRecord";
import { findBodyRecordDatasByUserId } from "../../dao/bodyRecordDao";

const prismaClient = new PrismaClient();

/**
 * 身体記録一覧データを取得する
 * @param params 身体記録一覧データ取得パラメータ
 * @returns 身体記録一覧レスポンス
 */
export const getBodyRecords = async (params: GetBodyRecorsdParam) => {
  return await prismaClient.$transaction(async (prisma) => {
    try {
      // 身体記録一覧データを取得
      const bodyRecordDatas = await getBodyRecordDatas(prisma, Number(params.userId));
      const response: GetBodyRecordsResponse = { bodyRecordDatas: bodyRecordDatas };
      return response;
    } catch (error) {
      throw error;
    }
  });
};

/**
 * 身体記録一覧データを取得する
 * @param prisma Prismaトランザクション
 * @param userId ユーザーID
 * @returns 身体記録一覧データ
 */
export const getBodyRecordDatas = async (prisma: Prisma.TransactionClient, userId: number) => {
  try {
    // 身体記録を取得
    const datas = await findBodyRecordDatasByUserId(prisma, userId);
    // データ変換
    const bodyRecordDatas: BodyRecordData[] = convertBodyRecordDatas(datas);
    return bodyRecordDatas;
  } catch (error) {
    throw error;
  }
};

/**
 * 身体記録一覧データ型に変換する
 * @param signalDatas 身体記録一覧
 * @returns 身体記録一覧データ
 */
const convertBodyRecordDatas = (datas: any) => {
  const bodyRecordDatas: BodyRecordData[] = [];
  for (const data of datas) {
    bodyRecordDatas.push(convertBodyRecordData(data));
  }
  return bodyRecordDatas;
};

/**
 * 身体記録データ型に変換する
 * @param data 身体記録
 * @returns 身体記録データ
 */
const convertBodyRecordData = (data: any) => {
  const bodyRecordData: BodyRecordData = {
    id: data.id,
    weight: data.weight,
    bodyFatPercentage: data.body_fat_percentage,
    registerDate: data.register_date,
  };
  return bodyRecordData;
};
