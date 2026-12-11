import { ListProvider, ListService } from "../../_types/app-query.type";
import { useAppQueries } from "../../_providers/QueriesProvider/QueriesProvider";

export const useAppQuery = <
  ProviderName extends ListProvider,
  ServiceName extends ListService<ProviderName>,
>(
  providerName: ProviderName,
  serviceName: ServiceName
) => {
  const queries = useAppQueries();

  return queries[providerName][serviceName];
};
