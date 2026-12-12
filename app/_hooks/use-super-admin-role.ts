import { useListQuery } from "./query/use-list-query";

export function useSuperAdminRole() {
  const roleQuery = useListQuery({
    service: "role",
    filter: { page: 1, perPage: 1, type: "SUPER_ADMIN" },
  });

  return {
    superAdminRole: roleQuery.data?.data[0],
    isLoading: roleQuery.isLoading,
  };
}
