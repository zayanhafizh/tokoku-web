import { createQueryKeys } from "@lukemorales/query-key-factory";
import { PaginatedResponse, StandardResponse } from "../_types/response.type";
import { stringify } from "qs";
import { Session } from "next-auth";
import { getSession, signOut } from "next-auth/react";
import { ContentTypes } from "../_types/content.type";
import { RequestMethod } from "../_types/method.types";
import { MutationArgsRequest } from "../_types/app-query.type";
import { QueryMetadata } from "../_types/query.type";
import { ApiError, normalizeErrorMessage } from "./api-error";

export type QueryFactoryParams = {
  providerUrl: string | ((session: Session | null) => string);
};

export class QueryFactory {
  private providerUrl: QueryFactoryParams["providerUrl"];

  constructor(params: QueryFactoryParams) {
    this.providerUrl = params.providerUrl;
  }

  private getRequestInit(accessToken: string, contentType?: ContentTypes, isFormData?: boolean) {
    const requestInit: RequestInit = {
      headers: isFormData
        ? {
            Authorization: `Bearer ${accessToken}`,
          }
        : {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": contentType ?? "application/json",
          },
    };

    return requestInit;
  }

  private async fetchJson<T>(
    url: RequestInfo | URL,
    { session }: QueryMetadata,
    init?: RequestInit,
    isFormData?: boolean,
    contentType?: ContentTypes,
    isRetry = false
  ): Promise<T> {
    try {
      const token = session?.accessToken!;
      const response = await fetch(url, {
        ...this.getRequestInit(token, contentType, isFormData),
        ...init,
      });

      // Token kedaluwarsa: ambil ulang sesi sekali, lalu ulangi request.
      if (response.status === 401 && !isRetry) {
        const refreshedSession = await getSession();

        if (refreshedSession?.accessToken && refreshedSession.accessToken !== token) {
          return this.fetchJson<T>(
            url,
            { session: refreshedSession },
            init,
            isFormData,
            contentType,
            true
          );
        }

        if (typeof window !== "undefined") {
          void signOut({
            redirectTo: `/login?callbackUrl=${encodeURIComponent(window.location.pathname)}`,
          });
        }
        throw new ApiError("Sesi Anda telah berakhir. Silakan masuk kembali.", {
          code: "UNAUTHORIZED",
          requestUrl: String(url),
          responseBody: {},
          status: 401,
        });
      }

      let responseJson: Record<string, any>;

      try {
        responseJson = await response.json();
      } catch (_error) {
        responseJson = {};
      }

      if (!response.ok) {
        throw new ApiError(
          normalizeErrorMessage(responseJson.message, response.statusText),
          {
            code:
              typeof responseJson.code === "string"
                ? responseJson.code
                : typeof responseJson.error === "string"
                  ? responseJson.error
                  : undefined,
            requestUrl: String(url),
            responseBody: responseJson,
            status: response.status,
          },
        );
      }

      return responseJson as T;
    } catch (error) {
      if (error instanceof ApiError || (error instanceof Error && error.name === "AbortError")) {
        throw error;
      }
      throw new ApiError("Tidak dapat terhubung ke server. Silakan coba lagi.", {
        code: "NETWORK_ERROR",
        requestUrl: String(url),
        responseBody: {},
        status: 0,
      });
    }
  }

  private getProviderUrl(service: string, session: Session | null) {
    const providerUrlString =
      typeof this.providerUrl === "string" ? this.providerUrl : this.providerUrl(session);

    return `${providerUrlString}/${service}`;
  }

  public getKeys<
    Key extends string,
    TList = {},
    TDetail = TList,
    TFilter extends Record<string, unknown> = Record<string, unknown>,
  >(service: Key) {
    const queries = createQueryKeys(service, {
      detail: (id: string, queryMetadata: QueryMetadata) => {
        const url = this.getProviderUrl(service, queryMetadata.session);

        return {
          queryKey: [id],
          queryFn: async ({ signal }: { signal: AbortSignal | undefined }) => {
            return this.fetchJson<StandardResponse<TDetail>>(`${url}/${id}`, queryMetadata, {
              method: "GET",
              signal,
            });
          },
        };
      },

      list: (queryMetadata: QueryMetadata & { filter?: TFilter }) => {
        const url = this.getProviderUrl(service, queryMetadata.session);

        const filter = queryMetadata.filter;

        return {
          queryKey: filter ? ["list", filter] : ["list"],
          queryFn: async ({ signal, pageParam }) => {
            const appliedFilter = { ...filter };

            if (pageParam) {
              appliedFilter.page = pageParam;
            }

            return this.fetchJson<PaginatedResponse<TList>>(
              `${url}?${stringify(appliedFilter, { strictNullHandling: true })}`,
              queryMetadata,
              {
                method: "GET",
                signal,
              }
            );
          },
        };
      },

      customQuery: (
        path: string,
        queryMetadata: QueryMetadata & { filter?: Record<string, any> }
      ) => {
        const url = this.getProviderUrl(service, queryMetadata.session);

        const filter = queryMetadata.filter;

        return {
          queryKey: filter ? ["custom", path, filter] : ["custom", path],
          queryFn: async ({ signal }: { signal: AbortSignal | undefined }) => {
            const appliedFilter = { ...filter };

            return this.fetchJson<Record<string, any>>(
              `${url}/${path}?${stringify(appliedFilter, { strictNullHandling: true })}`,
              queryMetadata,
              {
                method: "GET",
                signal,
              }
            );
          },
        };
      },
    });

    const mutations = {
      post: (queryMetadata: QueryMetadata) => {
        const url = this.getProviderUrl(service, queryMetadata.session);

        return {
          mutationFn: async (varibles: MutationArgsRequest) => {
            return this.fetchJson<StandardResponse<TDetail>>(
              url,
              queryMetadata,
              {
                method: "POST",
                body:
                  varibles.data instanceof FormData ? varibles.data : JSON.stringify(varibles.data),
              },
              varibles.data instanceof FormData,
              varibles.contentType
            );
          },
        };
      },

      patch: (id: string, queryMetadata: QueryMetadata) => {
        const url = this.getProviderUrl(service, queryMetadata.session);

        return {
          mutationFn: async (varibles: MutationArgsRequest) => {
            return this.fetchJson<StandardResponse<TDetail>>(
              `${url}/${id}`,
              queryMetadata,
              {
                method: "PATCH",
                body:
                  varibles.data instanceof FormData ? varibles.data : JSON.stringify(varibles.data),
              },
              varibles.data instanceof FormData,
              varibles.contentType
            );
          },
        };
      },

      delete: (id: string, queryMetadata: QueryMetadata) => {
        const url = this.getProviderUrl(service, queryMetadata.session);

        return {
          mutationFn: async () => {
            return this.fetchJson<StandardResponse<TDetail>>(`${url}/${id}`, queryMetadata, {
              method: "DELETE",
            });
          },
        };
      },

      customMutation: (path: string, method: RequestMethod, queryMetadata: QueryMetadata) => {
        const url = this.getProviderUrl(service, queryMetadata.session);

        return {
          mutationFn: async (varibles: MutationArgsRequest) => {
            return this.fetchJson<Record<string, any>>(
              `${url}/${path}`,
              queryMetadata,
              {
                method,
                body:
                  varibles.data instanceof FormData ? varibles.data : JSON.stringify(varibles.data),
              },
              varibles.data instanceof FormData,
              varibles.contentType
            );
          },
        };
      },
    };

    return {
      ...queries,
      ...mutations,
    };
  }
}
