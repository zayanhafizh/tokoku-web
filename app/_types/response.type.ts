export type StandardResponse<T> = {
  data: T;
};

export type PageMeta = {
  page: number;
  perPage: number;
  hasPrev: boolean;
  hasNext: boolean;
  totalPageCount: number;
  resultCount: number;
  showingFrom: number | null;
  showingTo: number | null;
  totalResultCount: number;
};

export type PaginatedResponse<T> = {
  data: T[];
  pageMeta: PageMeta;
};
