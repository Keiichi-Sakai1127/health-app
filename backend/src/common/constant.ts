/** 食事カテゴリー */
export const MEAL_CATEGORY = {
  MORNING: 1,
  LUNCH: 2,
  DINNER: 3,
  SNACK: 4,
} as const;
export type MealCategory = (typeof MEAL_CATEGORY)[keyof typeof MEAL_CATEGORY];
