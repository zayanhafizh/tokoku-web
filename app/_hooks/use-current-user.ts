import { useCustomQuery } from "./query/use-custom-query";
import { StandardResponse } from "../_types/response.type";
import { UserProfile } from "../_types/tokoku/user.type";

export function useCurrentUser() {
  const profileQuery = useCustomQuery<StandardResponse<UserProfile>>("me", { service: "user" });
  const user = profileQuery.data?.data;

  return {
    user,
    isSuperAdmin: user?.systemRole?.type === "SUPER_ADMIN",
    isLoading: profileQuery.isLoading,
  };
}
