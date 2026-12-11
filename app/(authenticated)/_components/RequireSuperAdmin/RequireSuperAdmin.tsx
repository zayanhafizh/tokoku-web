"use client";

import React from "react";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import { useCurrentUser } from "../../../_hooks/use-current-user";
import { UserProfile } from "../../../_types/tokoku/user.type";

type Props = {
  children: (currentUser: UserProfile) => React.ReactNode;
};

export default function RequireSuperAdmin({ children }: Props) {
  const { user, isSuperAdmin, isLoading } = useCurrentUser();

  if (isLoading) return <LoaderDots py="xl" />;

  if (!user || !isSuperAdmin) {
    return (
      <NoData
        withImage
        message="Halaman khusus superadmin"
        description="Akun Anda tidak memiliki akses ke halaman ini"
        wrapperProps={{ py: "xl" }}
      />
    );
  }

  return children(user);
}
