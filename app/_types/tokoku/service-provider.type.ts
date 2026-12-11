import {
  BoolFilter,
  SortOrder,
  StringFilter,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";

export type ProviderScheduleItem = {
  id: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
};

export type ServiceProvider = {
  id: string;
  storeId: string;
  userId: string;
  displayName: string;
  isActive: boolean;
  store: { id: string; name: string };
  user: { id: string; name: string; email: string };
  listProviderSchedule: ProviderScheduleItem[];
  createdAt: string;
  updatedAt: string;
};

export type ServiceProviderWhereInput = {
  storeId?: UuidFilter;
  displayName?: StringFilter;
  isActive?: BoolFilter;
};

export type ServiceProviderQueryParams = WhereAndOrderByPaginatedQueryString<
  ServiceProviderWhereInput,
  { displayName?: SortOrder }
>;

export type ProviderSchedule = ProviderScheduleItem & {
  providerId: string;
  provider: { id: string; displayName: string; storeId: string };
  createdAt: string;
  updatedAt: string;
};

export type ProviderScheduleQueryParams = WhereAndOrderByPaginatedQueryString<
  { providerId?: UuidFilter },
  { dayOfWeek?: SortOrder }
>;
