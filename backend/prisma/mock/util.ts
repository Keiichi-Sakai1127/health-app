/**
 * 日本時間に変換し、返却する
 * @param date 日付
 * @returns 日本時間
 */
export const getJpDate = (date: string) => {
  const now = new Date(new Date(date).getTime() + 9 * 60 * 60 * 1000);
  return now;
};
