import { keepPreviousData } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useWorkspaceStore } from "../_stores/workspace.store";
import { useListQuery } from "./query/use-list-query";
import { useCurrentUser } from "./use-current-user";

export function useWorkspace() {
  const { data: session } = useSession();
  const { isSuperAdmin } = useCurrentUser();
  const businessId = useWorkspaceStore((state) => state.businessId);
  const storeId = useWorkspaceStore((state) => state.storeId);
  const hasHydrated = useWorkspaceStore((state) => state.hasHydrated);
  const setBusinessId = useWorkspaceStore((state) => state.setBusinessId);
  const setStoreId = useWorkspaceStore((state) => state.setStoreId);

  const businessQuery = useListQuery(
    { service: "business", filter: { page: 1, perPage: 100 } },
    { enabled: !!session && hasHydrated },
  );

  const businesses = businessQuery.data?.data ?? [];
  const activeBusiness =
    businesses.find((business) => business.id === businessId) ?? businesses[0] ?? null;

  const storeQuery = useListQuery(
    {
      service: "store",
      filter: { page: 1, perPage: 100, businessId: activeBusiness?.id },
    },
    { enabled: !!activeBusiness, placeholderData: keepPreviousData },
  );

  const stores = (storeQuery.data?.data ?? []).filter(
    (store) => store.businessId === activeBusiness?.id,
  );
  const activeStore =
    stores.find((store) => store.id === storeId) ??
    stores.find((store) => store.isActive) ??
    null;

  return {
    businesses,
    stores,
    activeBusiness,
    activeStore,
    isOwner: !!activeBusiness && (isSuperAdmin || activeBusiness.ownerId === session?.user?.id),
    isSuperAdmin,
    isLoading:
      !hasHydrated || businessQuery.isLoading || (!!activeBusiness && storeQuery.isLoading),
    setBusinessId,
    setStoreId,
  };
}
