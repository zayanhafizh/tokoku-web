import {
  SortOrder,
  StringFilter,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";

export type Customer = {
  id: string;
  businessId: string;
  name: string;
  phone: string | null;
  email: string | null;
  _count: { listSale: number; listBooking: number };
  createdAt: string;
  updatedAt: string;
};

export type CustomerWhereInput = {
  businessId?: UuidFilter;
  name?: StringFilter;
};

export type CustomerQueryParams = WhereAndOrderByPaginatedQueryString<
  CustomerWhereInput,
  { name?: SortOrder }
>;
