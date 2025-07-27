import { Prisma, PrismaClient } from "@prisma/client";
import { GetMealHistorysParam, GetMealHistorysResponse, MealHistoryData } from "../type/mealHistory";
import { findMealHistoryDatasByUserId } from "../../dao/mealHistoryDao";

const prismaClient = new PrismaClient();

/**
 * 食事履歴一覧データを取得する
 * @param params 食事履歴一覧データ取得パラメータ
 * @returns 食事履歴一覧レスポンス
 */
export const getMealHistorys = async (params: GetMealHistorysParam) => {
  return await prismaClient.$transaction(async (prismaTransaction) => {
    try {
      // 食事履歴一覧データを取得
      const mealHistoryDatas = await getMealHistoryDatas(prismaTransaction, Number(params.userId));
      const response: GetMealHistorysResponse = { mealHistoryDatas: mealHistoryDatas };
      return response;
    } catch (error) {
      throw error;
    }
  });
};

/**
 * 食事履歴一覧データを取得する
 * @param prisma Prismaトランザクション
 * @param userId ユーザーID
 * @returns 食事履歴一覧データ
 */
export const getMealHistoryDatas = async (prisma: Prisma.TransactionClient, userId: number) => {
  try {
    // 食事履歴を取得
    const datas = await findMealHistoryDatasByUserId(prisma, userId);
    // データ変換
    const mealHistoryDatas: MealHistoryData[] = convertMealHistoryDatas(datas);
    return mealHistoryDatas;
  } catch (error) {
    throw error;
  }
};

/**
 * 食事履歴一覧データ型に変換する
 * @param signalDatas 食事履歴一覧
 * @returns 食事履歴一覧データ
 */
const convertMealHistoryDatas = (datas: any) => {
  const mealHistoryDatas: MealHistoryData[] = [];
  for (const data of datas) {
    mealHistoryDatas.push(convertMealHistoryData(data));
  }
  return mealHistoryDatas;
};

/**
 * 食事履歴データ型に変換する
 * @param data 食事履歴
 * @returns 食事履歴データ
 */
const convertMealHistoryData = (data: any) => {
  const mealHistoryData: MealHistoryData = {
    id: data.id,
    category: data.category,
    imagePath: data.image_path,
    registerDate: data.register_date,
  };
  return mealHistoryData;
};
