import {
  BoolFilter,
  EnumFilter,
  SortOrder,
  StringFilter,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";
import { BusinessType } from "./enum.type";

export type Business = {
  id: string;
  ownerId: string;
  name: string;
  businessType: BusinessType;
  enableBooking: boolean;
  enableStock: boolean;
  owner: { id: string; name: string; email: string };
  _count: { listStore: number; listProduct: number };
  createdAt: string;
  updatedAt: string;
};

export type BusinessWhereInput = {
  id?: UuidFilter;
  ownerId?: UuidFilter;
  name?: StringFilter;
  businessType?: EnumFilter<BusinessType>;
  enableBooking?: BoolFilter;
  enableStock?: BoolFilter;
};

export type BusinessOrderByInput = {
  name?: SortOrder;
  createdAt?: SortOrder;
};

export type BusinessQueryParams = WhereAndOrderByPaginatedQueryString<
  BusinessWhereInput,
  BusinessOrderByInput
>;
