import { Decimal } from "@prisma/client/runtime/library";

export type BodyRecordData = {
  id: number;
  weight: Decimal;
  bodyFatPercentage: Decimal;
  registerDate: Date;
};

export type GetBodyRecorsdParam = {
  userId: string;
};

export type GetBodyRecordsResponse = {
  bodyRecordDatas: BodyRecordData[];
};
