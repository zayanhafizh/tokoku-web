import { useSession } from "next-auth/react";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import {
  ProviderDetail,
  DetailResult,
  ListProvider,
  ListService,
} from "../../_types/app-query.type";
import { useAppQuery } from "./use-app-query";
import { QueryFactory } from "../../_libs/query-factory";

export const useDetailQuery = <
  ProviderName extends ListProvider,
  ServiceName extends ListService<ProviderName>,
  TDetailResult extends DetailResult<ProviderName, ServiceName>,
>(
  id: string,
  providerDetail: ProviderDetail<ProviderName, ServiceName>,
  options?: Omit<
    UseQueryOptions<any, unknown, TDetailResult, any>,
    "queryKey" | "queryFn"
  >,
) => {
  const { provider = "tokoku" as ProviderName, service } = providerDetail;

  const query = useAppQuery(provider, service) as ReturnType<
    QueryFactory["getKeys"]
  >;

  const session = useSession();

  const detailQuery = query.detail(id, {
    session: session.data,
  });

  return useQuery({
    ...detailQuery,
    ...options,
  });
};
