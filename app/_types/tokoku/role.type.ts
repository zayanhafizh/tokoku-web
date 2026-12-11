import {
  SortOrder,
  StringFilter,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";
import { PermissionAction, PermissionResource } from "./enum.type";

export type Role = {
  id: string;
  businessId: string;
  business: { id: string; name: string };
  name: string;
  listPermission: { id: string; resource: PermissionResource; action: PermissionAction }[];
  _count: { listStoreMember: number };
  createdAt: string;
  updatedAt: string;
};

export type RoleWhereInput = {
  id?: UuidFilter;
  businessId?: UuidFilter;
  name?: StringFilter;
};

export type RoleOrderByInput = {
  name?: SortOrder;
  createdAt?: SortOrder;
};

export type RoleQueryParams = WhereAndOrderByPaginatedQueryString<RoleWhereInput, RoleOrderByInput> & {
  search?: string;
};
