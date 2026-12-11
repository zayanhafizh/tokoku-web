import { useSession } from "next-auth/react";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import {
  ProviderDetail,
  ListFilter,
  ListProvider,
  ListResult,
  ListService,
} from "../../_types/app-query.type";
import { useAppQuery } from "./use-app-query";
import { QueryFactory } from "../../_libs/query-factory";
import { QueryMetadata } from "../../_types/query.type";

export const useListQuery = <
  ProviderName extends ListProvider,
  ServiceName extends ListService<ProviderName>,
  TListResult extends ListResult<ProviderName, ServiceName>,
  TListFilter extends ListFilter<ProviderName, ServiceName>,
>(
  providerDetail: ProviderDetail<ProviderName, ServiceName> & {
    filter?: TListFilter;
  },
  options?: Omit<
    UseQueryOptions<any, unknown, TListResult, any>,
    "queryKey" | "queryFn"
  >,
) => {
  const { provider = "tokoku" as ProviderName, service, filter } = providerDetail;

  const query = useAppQuery(provider, service) as ReturnType<
    QueryFactory["getKeys"]
  >;

  const session = useSession();

  const detailQuery = query.list({
    session: session.data,
    filter,
  } as QueryMetadata);

  return useQuery({
    ...detailQuery,
    ...options,
  });
};
