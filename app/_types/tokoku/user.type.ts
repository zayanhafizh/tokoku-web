import {
  BoolFilter,
  SortOrder,
  StringFilter,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";
import { BusinessType, RoleType } from "./enum.type";

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  isActive: boolean;
  systemRoleId: string | null;
  systemRole: { id: string; name: string; type: RoleType } | null;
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
  systemRoleId?: UuidFilter;
};

export type UserQueryParams = WhereAndOrderByPaginatedQueryString<
  UserWhereInput,
  { name?: SortOrder; email?: SortOrder; createdAt?: SortOrder }
> & { search?: string; hasSystemRole?: boolean };
