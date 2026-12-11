import dayjs from "dayjs";

export function formatDateTime(value: string | Date | null | undefined) {
  return value ? dayjs(value).format("D MMM YYYY, HH:mm") : "-";
}

export function formatDate(value: string | Date | null | undefined) {
  return value ? dayjs(value).format("D MMM YYYY") : "-";
}
