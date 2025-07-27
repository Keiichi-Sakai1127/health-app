import { getJpDate } from "./util";

export const mockUserDatas = [
  {
    id: 1,
    name: "鈴木 一郎",
    sex: 1,
    birthday: getJpDate("2000/10/01"),
  },
  {
    id: 2,
    name: "佐藤 花子",
    sex: 2,
    birthday: getJpDate("2002/12/15"),
  },
];
