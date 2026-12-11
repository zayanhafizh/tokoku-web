import {
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";
import { PermissionAction, PermissionResource } from "./enum.type";

export type Permission = {
  id: string;
  roleId: string;
  resource: PermissionResource;
  action: PermissionAction;
  role: { id: string; name: string; businessId: string };
  createdAt: string;
  updatedAt: string;
};

export type PermissionQueryParams = WhereAndOrderByPaginatedQueryString<
  { roleId?: UuidFilter },
  { resource?: "asc" | "desc" }
>;
