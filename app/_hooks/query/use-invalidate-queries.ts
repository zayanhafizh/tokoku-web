import { QueryFactory } from "@/app/_libs/query-factory";
import { ListProvider, ListService } from "@/app/_types/app-query.type";
import { QueryKey, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { appQuery } from "@/app/_queries";

export type InvalidateQueryProps<
  ProviderName extends ListProvider,
  ServiceName extends ListService<ProviderName>
> = {
  method: "list",
  provider?: ProviderName,
  service: ServiceName
} | {
  method: "detail",
  id: string,
  provider?: ProviderName,
  service: ServiceName,
} | {
  method: "custom",
  path: string,
  provider?: ProviderName,
  service: ServiceName
} | {
  method: "key",
  key: QueryKey
};

export const useInvalidateQueries = () => {
  const { data: session } = useSession()
  const queryClient = useQueryClient()

  return async <
    ProviderName extends ListProvider,
    ServiceName extends ListService<ProviderName>
  >(data: InvalidateQueryProps<
    ProviderName,
    ServiceName
  > | InvalidateQueryProps<
    ProviderName,
    ServiceName
  >[]) => {
    data = data instanceof Array ? data : [data]

    const promises = data.map((d) => {
      if (d.method === "key") {
        return queryClient.invalidateQueries({ queryKey: d.key })
      } else {
        const providerName = (d.provider ?? "tokoku") as ProviderName;
        const query = appQuery[providerName][d.service] as ReturnType<
          QueryFactory["getKeys"]
        >

        if (d.method === "list") {
          const queryKey = query.list({
            session: session
          }).queryKey

          return queryClient.invalidateQueries({ queryKey })
        } else if (d.method === "detail") {
          const queryKey = query.detail(d.id, {
            session: session,
          }).queryKey

          return queryClient.invalidateQueries({ queryKey })
        } else {
          const queryKey = query.customQuery(d.path, {
            session: session,
          }).queryKey;

          return queryClient.invalidateQueries({ queryKey })
        }
      }
    })

    return Promise.all(promises)
  }
}
