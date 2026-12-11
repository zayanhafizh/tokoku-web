import { mergeQueryKeys } from "@lukemorales/query-key-factory";
import { QueryFactory } from "../_libs/query-factory";
import { Business, BusinessQueryParams } from "../_types/tokoku/business.type";
import { Store, StoreQueryParams } from "../_types/tokoku/store.type";
import { Role, RoleQueryParams } from "../_types/tokoku/role.type";
import { Permission, PermissionQueryParams } from "../_types/tokoku/permission.type";
import { StoreMember, StoreMemberQueryParams } from "../_types/tokoku/store-member.type";
import { Category, CategoryQueryParams } from "../_types/tokoku/category.type";
import { Product, ProductQueryParams } from "../_types/tokoku/product.type";
import { Customer, CustomerQueryParams } from "../_types/tokoku/customer.type";
import {
  Stock,
  StockMovement,
  StockMovementQueryParams,
  StockQueryParams,
} from "../_types/tokoku/stock.type";
import { Sale, SaleDetail, SaleQueryParams } from "../_types/tokoku/sale.type";
import { Payment, PaymentQueryParams } from "../_types/tokoku/payment.type";
import {
  ProviderSchedule,
  ProviderScheduleQueryParams,
  ServiceProvider,
  ServiceProviderQueryParams,
} from "../_types/tokoku/service-provider.type";
import {
  BookingResource,
  BookingResourceQueryParams,
} from "../_types/tokoku/booking-resource.type";
import { Booking, BookingQueryParams } from "../_types/tokoku/booking.type";
import { ManagedUser, UserQueryParams } from "../_types/tokoku/user.type";

const factory = new QueryFactory({
  providerUrl: `${process.env.NEXT_PUBLIC_BACKEND_HOST}/v1`,
});

export const tokokuQueries = mergeQueryKeys(
  factory.getKeys<"user", ManagedUser, ManagedUser, UserQueryParams>("user"),
  factory.getKeys<"business", Business, Business, BusinessQueryParams>("business"),
  factory.getKeys<"store", Store, Store, StoreQueryParams>("store"),
  factory.getKeys<"role", Role, Role, RoleQueryParams>("role"),
  factory.getKeys<"permission", Permission, Permission, PermissionQueryParams>("permission"),
  factory.getKeys<"store-member", StoreMember, StoreMember, StoreMemberQueryParams>(
    "store-member",
  ),
  factory.getKeys<"category", Category, Category, CategoryQueryParams>("category"),
  factory.getKeys<"product", Product, Product, ProductQueryParams>("product"),
  factory.getKeys<"customer", Customer, Customer, CustomerQueryParams>("customer"),
  factory.getKeys<"stock", Stock, Stock, StockQueryParams>("stock"),
  factory.getKeys<"stock-movement", StockMovement, StockMovement, StockMovementQueryParams>(
    "stock-movement",
  ),
  factory.getKeys<"sale", Sale, SaleDetail, SaleQueryParams>("sale"),
  factory.getKeys<"payment", Payment, Payment, PaymentQueryParams>("payment"),
  factory.getKeys<
    "service-provider",
    ServiceProvider,
    ServiceProvider,
    ServiceProviderQueryParams
  >("service-provider"),
  factory.getKeys<
    "provider-schedule",
    ProviderSchedule,
    ProviderSchedule,
    ProviderScheduleQueryParams
  >("provider-schedule"),
  factory.getKeys<
    "booking-resource",
    BookingResource,
    BookingResource,
    BookingResourceQueryParams
  >("booking-resource"),
  factory.getKeys<"booking", Booking, Booking, BookingQueryParams>("booking"),
);
