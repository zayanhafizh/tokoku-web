import {
  BoolFilter,
  EnumFilter,
  SortOrder,
  StringFilter,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";
import { BigIntString, PricingUnit, ProductType } from "./enum.type";

export type Product = {
  id: string;
  businessId: string;
  categoryId: string | null;
  sku: string;
  name: string;
  type: ProductType;
  pricingUnit: PricingUnit;
  price: BigIntString;
  costPrice: BigIntString;
  unit: string | null;
  durationMinutes: number | null;
  trackStock: boolean;
  category: { id: string; name: string } | null;
  createdAt: string;
  updatedAt: string;
};

export type ProductWhereInput = {
  businessId?: UuidFilter;
  categoryId?: UuidFilter;
  sku?: StringFilter;
  name?: StringFilter;
  type?: EnumFilter<ProductType>;
  trackStock?: BoolFilter;
};

export type ProductQueryParams = WhereAndOrderByPaginatedQueryString<
  ProductWhereInput,
  { name?: SortOrder; sku?: SortOrder }
>;
