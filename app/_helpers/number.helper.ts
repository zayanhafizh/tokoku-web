const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("id-ID");

export function toNumber(value: string | number | null | undefined) {
  if (value === null || value === undefined || value === "") return 0;

  return typeof value === "number" ? value : Number(value);
}

export function formatRupiah(value: string | number | null | undefined) {
  return rupiahFormatter.format(toNumber(value));
}

export function formatNumber(value: string | number | null | undefined) {
  return numberFormatter.format(toNumber(value));
}
