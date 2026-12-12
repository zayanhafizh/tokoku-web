import {
  EnumFilter,
  SortOrder,
  StringFilter,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";
import { PermissionAction, PermissionResource, RoleType } from "./enum.type";

export type Role = {
  id: string;
  businessId: string | null;
  business: { id: string; name: string } | null;
  name: string;
  type: RoleType;
  listPermission: { id: string; resource: PermissionResource; action: PermissionAction }[];
  _count: { listStoreMember: number; listSystemUser: number };
  createdAt: string;
  updatedAt: string;
};

export type RoleWhereInput = {
  id?: UuidFilter;
  businessId?: UuidFilter;
  name?: StringFilter;
  type?: EnumFilter<RoleType>;
};

export type RoleOrderByInput = {
  name?: SortOrder;
  createdAt?: SortOrder;
};

export type RoleQueryParams = WhereAndOrderByPaginatedQueryString<RoleWhereInput, RoleOrderByInput> & {
  search?: string;
};
