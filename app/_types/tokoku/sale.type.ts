import {
  DateTimeFilter,
  EnumFilter,
  SortOrder,
  StringFilter,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";
import { BigIntString, PaymentMethod, SaleStatus } from "./enum.type";

export type Sale = {
  id: string;
  storeId: string;
  cashierId: string;
  customerId: string | null;
  invoiceNo: string;
  subtotal: BigIntString;
  discount: BigIntString;
  tax: BigIntString;
  total: BigIntString;
  status: SaleStatus;
  store: { id: string; name: string };
  cashier: { id: string; name: string };
  customer: { id: string; name: string; phone: string | null } | null;
  createdAt: string;
  updatedAt: string;
};

export type SalePayment = {
  id: string;
  method: PaymentMethod;
  amount: BigIntString;
  amountReceived: BigIntString | null;
  changeAmount: BigIntString | null;
  reference: string | null;
  paidAt: string;
};

export type SaleDetail = Sale & {
  listSaleItem: {
    id: string;
    productId: string;
    bookingId: string | null;
    qty: number;
    unitPrice: BigIntString;
    discount: BigIntString;
    subtotal: BigIntString;
    product: { id: string; sku: string; name: string; unit: string | null };
  }[];
  listPayment: SalePayment[];
};

export type SaleWhereInput = {
  storeId?: UuidFilter;
  invoiceNo?: StringFilter;
  status?: EnumFilter<SaleStatus>;
  createdAt?: DateTimeFilter;
};

export type SaleQueryParams = WhereAndOrderByPaginatedQueryString<
  SaleWhereInput,
  { createdAt?: SortOrder }
>;
