import {
  SortOrder,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";
import { BigIntString, StockMovementType } from "./enum.type";

export type Stock = {
  id: string;
  storeId: string;
  productId: string;
  quantity: BigIntString;
  minQuantity: BigIntString;
  store: { id: string; name: string };
  product: { id: string; sku: string; name: string; unit: string | null };
  createdAt: string;
  updatedAt: string;
};

export type StockWhereInput = {
  storeId?: UuidFilter;
  productId?: UuidFilter;
};

export type StockQueryParams = WhereAndOrderByPaginatedQueryString<
  StockWhereInput,
  { quantity?: SortOrder; createdAt?: SortOrder }
>;

export type StockMovement = {
  id: string;
  stockId: string;
  type: StockMovementType;
  quantity: BigIntString;
  referenceId: string | null;
  createdById: string | null;
  note: string | null;
  stock: {
    id: string;
    storeId: string;
    product: { id: string; sku: string; name: string };
  };
  createdBy: { id: string; name: string } | null;
  createdAt: string;
};

export type StockMovementWhereInput = {
  stockId?: UuidFilter;
  type?: StockMovementType;
};

export type StockMovementQueryParams = WhereAndOrderByPaginatedQueryString<
  StockMovementWhereInput,
  { createdAt?: SortOrder }
>;
