import { BoolFilter, SortOrder, StringFilter, WhereAndOrderByPaginatedQueryString } from "../prisma-query-filter";
import { BusinessType } from "./enum.type";

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  isActive: boolean;
  isSuperAdmin: boolean;
  createdAt: string;
  updatedAt: string;
};

export type UserProfile = User & {
  listOwnedBusiness: { id: string; name: string; businessType: BusinessType }[];
  listStoreMember: {
    id: string;
    store: { id: string; name: string; businessId: string };
    role: { id: string; name: string };
  }[];
};

export type ManagedUser = User & {
  listOwnedBusiness: { id: string; name: string }[];
  listStoreMember: {
    id: string;
    store: { id: string; name: string; business: { name: string } };
    role: { id: string; name: string };
  }[];
  _count: {
    listOwnedBusiness: number;
    listStoreMember: number;
    listSaleAsCashier: number;
    listServiceProvider: number;
    listStockMovementCreated: number;
    listBookingCreated: number;
  };
};

export type UserWhereInput = {
  name?: StringFilter;
  email?: StringFilter;
  isActive?: BoolFilter;
  isSuperAdmin?: BoolFilter;
};

export type UserQueryParams = WhereAndOrderByPaginatedQueryString<
  UserWhereInput,
  { name?: SortOrder; email?: SortOrder; createdAt?: SortOrder }
> & { search?: string };
