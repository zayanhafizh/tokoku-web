import {
  BoolFilter,
  SortOrder,
  StringFilter,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";
import { BigIntString, BookingResourceType, PricingUnit } from "./enum.type";

export type BookingResource = {
  id: string;
  storeId: string;
  productId: string;
  providerId: string | null;
  type: BookingResourceType;
  name: string;
  capacity: number;
  priceOverride: BigIntString | null;
  durationOverride: number | null;
  isActive: boolean;
  store: { id: string; name: string };
  product: {
    id: string;
    name: string;
    price: BigIntString;
    pricingUnit: PricingUnit;
    durationMinutes: number | null;
  };
  provider: { id: string; displayName: string } | null;
  createdAt: string;
  updatedAt: string;
};

export type BookingResourceWhereInput = {
  storeId?: UuidFilter;
  name?: StringFilter;
  isActive?: BoolFilter;
};

export type BookingResourceQueryParams = WhereAndOrderByPaginatedQueryString<
  BookingResourceWhereInput,
  { name?: SortOrder }
>;
