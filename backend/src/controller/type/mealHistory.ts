export type MealHistoryData = {
  id: number;
  category: number;
  imagePath: string;
  registerDate: Date;
};

export type GetMealHistorysParam = {
  userId: string;
};

export type GetMealHistorysResponse = {
  mealHistoryDatas: MealHistoryData[];
};
