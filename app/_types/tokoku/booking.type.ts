import {
  DateTimeFilter,
  EnumFilter,
  SortOrder,
  UuidFilter,
  WhereAndOrderByPaginatedQueryString,
} from "../prisma-query-filter";
import {
  BigIntString,
  BookingResourceType,
  BookingStatus,
  DepositStatus,
  SaleStatus,
} from "./enum.type";

export type Booking = {
  id: string;
  storeId: string;
  customerId: string;
  bookingResourceId: string;
  createdById: string;
  startAt: string;
  endAt: string;
  nextBillingDate: string | null;
  depositAmount: BigIntString;
  depositStatus: DepositStatus;
  status: BookingStatus;
  notes: string | null;
  store: { id: string; name: string };
  customer: { id: string; name: string; phone: string | null };
  bookingResource: {
    id: string;
    name: string;
    type: BookingResourceType;
    product: { id: string; name: string };
    provider: { id: string; displayName: string } | null;
  };
  createdBy: { id: string; name: string };
  listSaleItem: {
    id: string;
    subtotal: BigIntString;
    sale: { id: string; invoiceNo: string; status: SaleStatus };
  }[];
  createdAt: string;
  updatedAt: string;
};

export type BookingWhereInput = {
  storeId?: UuidFilter;
  status?: EnumFilter<BookingStatus>;
  startAt?: DateTimeFilter;
};

export type BookingQueryParams = WhereAndOrderByPaginatedQueryString<
  BookingWhereInput,
  { startAt?: SortOrder }
>;
