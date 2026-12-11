import { appQuery } from "../_queries";
import { ContentTypes } from "./content.type";

type GetQueryFn<T> = T extends { queryFn: infer D } ? D : never;

type GetFunctionType<T> = T extends (...args: any[]) => infer R ? R : never;

type ExtractResultType<T> = Awaited<
  GetFunctionType<GetQueryFn<GetFunctionType<T>>>
>;

type GetDetailType<Query> = Query extends { detail: infer DetailType }
  ? ExtractResultType<DetailType>
  : never;

type GetListType<Query> = Query extends { list: infer ResultType }
  ? ExtractResultType<ResultType>
  : never;

export type AppQuery = typeof appQuery;

export type ListProvider = keyof AppQuery;

export type ListService<ProviderName extends ListProvider> =
  keyof AppQuery[ProviderName];

export type QueryType<
  ProviderName extends ListProvider,
  ServiceName extends ListService<ProviderName>,
> = AppQuery[ProviderName][ServiceName];

export type DetailResult<
  ProviderName extends ListProvider,
  ServiceName extends ListService<ProviderName>,
> = GetDetailType<QueryType<ProviderName, ServiceName>>;

export type ListResult<
  ProviderName extends ListProvider,
  ServiceName extends ListService<ProviderName>,
> = GetListType<QueryType<ProviderName, ServiceName>>;

export type ProviderDetail<
  ProviderName extends ListProvider,
  ServiceName extends ListService<ProviderName>,
> = {
  provider?: ProviderName;
  service: ServiceName;
};

type GetFunctionParam<T> = T extends (...args: infer K) => infer _R ? K : never;
type GetFilterParam<T> = T extends { filter?: infer K } ? K : never;

export type ListFilter<
  ProviderName extends ListProvider,
  ServiceName extends ListService<ProviderName>,
> = GetFilterParam<
  GetFunctionParam<
    QueryType<ProviderName, ServiceName> extends {
      list: infer ResultType;
    }
    ? ResultType
    : never
  >[0]
>;

export type MutationArgsRequest = {
  data?: Record<string, any> | Array<Record<string, any>> | FormData,
  contentType?: ContentTypes
}
