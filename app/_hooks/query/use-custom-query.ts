import { useSession } from "next-auth/react";
import {
  QueryFunction,
  useQuery,
  UseQueryOptions,
} from "@tanstack/react-query";
import {
  ProviderDetail,
  ListProvider,
  ListService,
} from "../../_types/app-query.type";
import { useAppQuery } from "./use-app-query";
import { QueryFactory } from "../../_libs/query-factory";

export const useCustomQuery = <
  TCustomResult extends Record<string, any> = Record<string, any>,
  TCustomFilter extends Record<string, any> = Record<string, any>,
  ProviderName extends ListProvider = ListProvider,
  ServiceName extends
    ListService<ProviderName> = ListService<ListProvider>,
>(
  path: string,
  providerDetail: ProviderDetail<ProviderName, ServiceName> & {
    filter?: TCustomFilter;
  },
  options?: Omit<
    UseQueryOptions<any, unknown, TCustomResult, any>,
    "queryKey" | "queryFn"
  >,
) => {
  const { provider = "tokoku" as ProviderName, service, filter } = providerDetail;

  const query = useAppQuery(provider, service) as ReturnType<
    QueryFactory["getKeys"]
  >;

  const session = useSession();

  const customQuery = query.customQuery(path, {
    session: session.data,
    filter,
  });

  return useQuery({
    queryKey: customQuery.queryKey,
    queryFn: customQuery.queryFn as QueryFunction<
      TCustomResult,
      | readonly [string, "customQuery", string, string, Record<string, any>]
      | readonly [string, "customQuery", string, string]
    >,
    ...options,
  });
};
