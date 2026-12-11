import {
  SortOrder,
  StringFilter,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";

export type Category = {
  id: string;
  businessId: string;
  name: string;
  _count: { listProduct: number };
  createdAt: string;
  updatedAt: string;
};

export type CategoryWhereInput = {
  businessId?: UuidFilter;
  name?: StringFilter;
};

export type CategoryQueryParams = WhereAndOrderByPaginatedQueryString<
  CategoryWhereInput,
  { name?: SortOrder }
>;
