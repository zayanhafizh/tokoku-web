import {
  SortOrder,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";

export type StoreMember = {
  id: string;
  userId: string;
  storeId: string;
  roleId: string;
  user: { id: string; name: string; email: string; phone: string | null };
  store: { id: string; name: string; businessId: string };
  role: { id: string; name: string };
  createdAt: string;
  updatedAt: string;
};

export type StoreMemberWhereInput = {
  storeId?: UuidFilter;
  roleId?: UuidFilter;
  userId?: UuidFilter;
};

export type StoreMemberQueryParams = WhereAndOrderByPaginatedQueryString<
  StoreMemberWhereInput,
  { createdAt?: SortOrder }
>;
