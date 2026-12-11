import { useMutation, UseMutationOptions, UseMutationResult } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { QueryMetadata } from "@/app/_types/query.type";
import { QueryFactory } from "@/app/_libs/query-factory";
import { useAppQuery } from "./use-app-query";
import {
  MutationArgsRequest,
  ProviderDetail,
  DetailResult,
  ListProvider,
  ListService,
} from "@/app/_types/app-query.type";
import { InvalidateQueryProps, useInvalidateQueries } from "./use-invalidate-queries";

export const usePostMutation = <
  ProviderName extends ListProvider,
  ServiceName extends ListService<ProviderName>,
>(
  providerDetail: ProviderDetail<ProviderName, ServiceName>,
  options?: Omit<
    UseMutationOptions<unknown, any, MutationArgsRequest, unknown>,
    "mutationKey" | "mutationFn"
  >,
  invalidateQueries?:
    | InvalidateQueryProps<ProviderName, ServiceName>
    | InvalidateQueryProps<ProviderName, ServiceName>[]
) => {
  const { provider = "tokoku" as ProviderName, service } = providerDetail;

  const mutation = useAppQuery(provider, service) as ReturnType<QueryFactory["getKeys"]>;

  const session = useSession();
  const invalidateQuery = useInvalidateQueries();

  const onSuccess = async (data: unknown, variables: any, context: unknown) => {
    if (invalidateQueries) {
      await invalidateQuery(invalidateQueries);
    }

    if (options?.onSuccess) {
      // @ts-expect-error Expecting something here
      options.onSuccess(data, variables, context);
    }
  };

  const detailMutation = mutation.post({
    session: session.data,
  } as QueryMetadata);

  return useMutation({
    mutationFn: detailMutation.mutationFn,
    ...options,
    onSuccess,
  }) as UseMutationResult<
    DetailResult<ProviderName, ServiceName>,
    any,
    MutationArgsRequest,
    unknown
  >;
};
