import {
  BookingResourceType,
  BookingStatus,
  BusinessType,
  DepositStatus,
  PaymentMethod,
  PermissionAction,
  PermissionResource,
  PricingUnit,
  ProductType,
  SaleStatus,
  StockMovementType,
} from "../_types/tokoku/enum.type";

export const BUSINESS_TYPE_LABEL: Record<BusinessType, string> = {
  RETAIL: "Retail",
  FOOD_BEVERAGE: "Makanan & Minuman",
  SERVICE: "Jasa",
  RENTAL: "Penyewaan",
  ACCOMMODATION: "Akomodasi",
  OTHER: "Lainnya",
};

export const PRODUCT_TYPE_LABEL: Record<ProductType, string> = {
  GOODS: "Barang",
  SERVICE: "Jasa",
  RENTAL: "Sewa",
};

export const PRICING_UNIT_LABEL: Record<PricingUnit, string> = {
  PER_ITEM: "Per item",
  PER_SESSION: "Per sesi",
  PER_HOUR: "Per jam",
  PER_DAY: "Per hari",
  PER_MONTH: "Per bulan",
};

export const STOCK_MOVEMENT_TYPE_LABEL: Record<StockMovementType, string> = {
  IN: "Masuk",
  OUT: "Keluar",
  ADJUSTMENT: "Penyesuaian",
  SALE: "Penjualan",
  SALE_VOID: "Batal jual",
};

export const SALE_STATUS_LABEL: Record<SaleStatus, string> = {
  PENDING: "Belum lunas",
  PAID: "Lunas",
  VOID: "Dibatalkan",
};

export const SALE_STATUS_COLOR: Record<SaleStatus, string> = {
  PENDING: "yellow",
  PAID: "green",
  VOID: "gray",
};

export const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  CASH: "Tunai",
  BANK_TRANSFER: "Transfer bank",
  QRIS: "QRIS",
  DEBIT_CARD: "Kartu debit",
  CREDIT_CARD: "Kartu kredit",
  E_WALLET: "Dompet digital",
};

export const BOOKING_RESOURCE_TYPE_LABEL: Record<BookingResourceType, string> = {
  PERSON: "Orang",
  ROOM: "Ruangan",
  UNIT: "Unit",
  EQUIPMENT: "Peralatan",
};

export const DEPOSIT_STATUS_LABEL: Record<DepositStatus, string> = {
  NONE: "Tanpa deposit",
  PENDING: "Menunggu",
  PAID: "Dibayar",
  REFUNDED: "Dikembalikan",
  FORFEITED: "Hangus",
};

export const BOOKING_STATUS_LABEL: Record<BookingStatus, string> = {
  PENDING: "Menunggu",
  CONFIRMED: "Dikonfirmasi",
  CHECKED_IN: "Check-in",
  COMPLETED: "Selesai",
  CANCELLED: "Dibatalkan",
  NO_SHOW: "Tidak datang",
};

export const BOOKING_STATUS_COLOR: Record<BookingStatus, string> = {
  PENDING: "yellow",
  CONFIRMED: "blue",
  CHECKED_IN: "violet",
  COMPLETED: "green",
  CANCELLED: "gray",
  NO_SHOW: "red",
};

/** Harus sama dengan allowedStatusTransitions di booking.service.ts backend. */
export const BOOKING_STATUS_TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["CHECKED_IN", "CANCELLED", "NO_SHOW"],
  CHECKED_IN: ["COMPLETED"],
  COMPLETED: [],
  CANCELLED: [],
  NO_SHOW: [],
};

export const PERMISSION_ACTION_LABEL: Record<PermissionAction, string> = {
  MANAGE: "Kelola semua",
  CREATE: "Tambah",
  READ: "Lihat",
  UPDATE: "Ubah",
  DELETE: "Hapus",
};

export const PERMISSION_RESOURCE_LABEL: Record<PermissionResource, string> = {
  Booking: "Booking",
  BookingResource: "Sumber daya booking",
  Business: "Usaha",
  Category: "Kategori",
  Customer: "Pelanggan",
  Payment: "Pembayaran",
  Permission: "Izin",
  Product: "Produk",
  ProviderSchedule: "Jadwal penyedia",
  Role: "Peran",
  Sale: "Penjualan",
  SaleItem: "Item penjualan",
  ServiceProvider: "Penyedia jasa",
  Stock: "Stok",
  StockMovement: "Mutasi stok",
  Store: "Cabang",
  StoreMember: "Anggota cabang",
};

export const DAY_OF_WEEK_LABEL = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

export function toSelectData<T extends string>(labels: Record<T, string>) {
  return (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }));
}
