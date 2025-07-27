import { PrismaClient } from "@prisma/client";
import Decimal from "decimal.js";
import { mockBodyRecordDatas } from "./mock/bodyRecord";
import { mockUserDatas } from "./mock/user";
import { mockMealHistoryDatas } from "./mock/mealHistory";

const prismaClient = new PrismaClient();

const main = async () => {
  const users = Object.values(mockUserDatas).map((data) =>
    prismaClient.user.upsert({
      where: {
        id: data.id,
      },
      update: {
        name: data.name,
        sex: data.sex,
        birthday: data.birthday,
      },
      create: {
        id: data.id,
        name: data.name,
        sex: data.sex,
        birthday: data.birthday,
      },
    })
  );
  await prismaClient.$transaction([...users]);

  const bodyRecords = Object.values(mockBodyRecordDatas).map((data) =>
    prismaClient.body_record.upsert({
      where: {
        user_id_id: {
          user_id: data.userId,
          id: data.id,
        },
      },
      update: {
        weight: new Decimal(data.weight),
        body_fat_percentage: new Decimal(data.bodyFatPercentage),
        register_date: data.registerDate,
      },
      create: {
        user_id: data.userId,
        id: data.id,
        weight: data.weight,
        body_fat_percentage: data.bodyFatPercentage,
        register_date: data.registerDate,
      },
    })
  );
  await prismaClient.$transaction([...bodyRecords]);

  const mealHistorys = Object.values(mockMealHistoryDatas).map((data) =>
    prismaClient.meal_history.upsert({
      where: {
        user_id_id: {
          user_id: data.userId,
          id: data.id,
        },
      },
      update: {
        category: data.category,
        image_path: data.imagePath,
        register_date: data.registerDate,
      },
      create: {
        user_id: data.userId,
        id: data.id,
        category: data.category,
        image_path: data.imagePath,
        register_date: data.registerDate,
      },
    })
  );
  await prismaClient.$transaction([...mealHistorys]);
};

main()
  .catch((e: Error) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prismaClient.$disconnect();
  });
