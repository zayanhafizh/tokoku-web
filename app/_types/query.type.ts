import { Session } from "next-auth";

export type QueryMetadata<T extends {} = {}> = {
  session: Session | null;
} & T;

export type QueryResponse<T> = { data: T };

export type QueryResponseWithPageMeta<T> = {
  data: T;
  pageMeta: {
    page: number;
    perPage: number;
    hasPrev: boolean;
    hasNext: boolean;
    totalPageCount: number;
    showingFrom: number;
    showingTo: number;
    resultCount: number;
    totalResultCount: number;
  };
};

export type QueryFilterWithPagination<T> = Partial<
  { page: number; perPage: number } & T
>;

export type InferQueryResponseData<T> = T extends QueryResponse<infer Data>
  ? Data
  : T extends QueryResponseWithPageMeta<infer Data>
  ? Data
  : never;

export type ItemOf<T> = T extends (infer U)[] ? U : never;
