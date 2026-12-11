import { UuidFilter, WhereAndOrderByPaginatedQueryString } from "../prisma-query-filter";
import { SalePayment } from "./sale.type";
import { BigIntString, SaleStatus } from "./enum.type";

export type Payment = SalePayment & {
  saleId: string;
  sale: {
    id: string;
    invoiceNo: string;
    storeId: string;
    total: BigIntString;
    status: SaleStatus;
  };
  createdAt: string;
};

export type PaymentQueryParams = WhereAndOrderByPaginatedQueryString<
  { saleId?: UuidFilter },
  { paidAt?: "asc" | "desc" }
>;
