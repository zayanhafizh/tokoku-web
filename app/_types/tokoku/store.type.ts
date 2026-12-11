import {
  BoolFilter,
  SortOrder,
  StringFilter,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";
import { BusinessType } from "./enum.type";

export type Store = {
  id: string;
  businessId: string;
  name: string;
  address: string | null;
  phone: string | null;
  isActive: boolean;
  business: { id: string; name: string; businessType: BusinessType };
  _count: { listStoreMember: number };
  createdAt: string;
  updatedAt: string;
};

export type StoreWhereInput = {
  id?: UuidFilter;
  businessId?: UuidFilter;
  name?: StringFilter;
  isActive?: BoolFilter;
};

export type StoreOrderByInput = {
  name?: SortOrder;
  createdAt?: SortOrder;
};

export type StoreQueryParams = WhereAndOrderByPaginatedQueryString<
  StoreWhereInput,
  StoreOrderByInput
>;
