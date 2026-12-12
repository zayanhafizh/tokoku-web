export type BusinessType =
  | "RETAIL"
  | "FOOD_BEVERAGE"
  | "SERVICE"
  | "RENTAL"
  | "ACCOMMODATION"
  | "OTHER";

export type RoleType = "SUPER_ADMIN" | "OWNER" | "CUSTOM";

export type PermissionAction = "MANAGE" | "CREATE" | "READ" | "UPDATE" | "DELETE";

export type PermissionResource =
  | "Booking"
  | "BookingResource"
  | "Business"
  | "Category"
  | "Customer"
  | "Payment"
  | "Permission"
  | "Product"
  | "ProviderSchedule"
  | "Role"
  | "Sale"
  | "SaleItem"
  | "ServiceProvider"
  | "Stock"
  | "StockMovement"
  | "Store"
  | "StoreMember";

export type ProductType = "GOODS" | "SERVICE" | "RENTAL";

export type PricingUnit = "PER_ITEM" | "PER_SESSION" | "PER_HOUR" | "PER_DAY" | "PER_MONTH";

export type StockMovementType = "IN" | "OUT" | "ADJUSTMENT" | "SALE" | "SALE_VOID";

export type SaleStatus = "PENDING" | "PAID" | "VOID";

export type PaymentMethod =
  | "CASH"
  | "BANK_TRANSFER"
  | "QRIS"
  | "DEBIT_CARD"
  | "CREDIT_CARD"
  | "E_WALLET";

export type BookingResourceType = "PERSON" | "ROOM" | "UNIT" | "EQUIPMENT";

export type DepositStatus = "NONE" | "PENDING" | "PAID" | "REFUNDED" | "FORFEITED";

export type BookingStatus =
  | "PENDING"
  | "CONFIRMED"
  | "CHECKED_IN"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";

/** Nilai BigInt dari backend dikirim sebagai string agar presisi tidak hilang. */
export type BigIntString = string;
