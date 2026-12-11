"use client";

import { Button } from "@mantine/core";
import Link from "next/link";
import React from "react";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import { useWorkspace } from "../../../_hooks/use-workspace";
import { Business } from "../../../_types/tokoku/business.type";
import { Store } from "../../../_types/tokoku/store.type";

type Props =
  | {
      requireStore?: false;
      children: (workspace: { business: Business; store: Store | null }) => React.ReactNode;
    }
  | {
      requireStore: true;
      children: (workspace: { business: Business; store: Store }) => React.ReactNode;
    };

export default function RequireWorkspace({ requireStore, children }: Props) {
  const { activeBusiness, activeStore, isOwner, isLoading } = useWorkspace();

  if (isLoading) return <LoaderDots py="xl" />;

  if (!activeBusiness) {
    return (
      <NoData
        withImage
        message="Anda belum punya usaha"
        description={
          <Button component={Link} href="/pengaturan/usaha" mt="sm" mx="auto">
            Buat usaha
          </Button>
        }
        wrapperProps={{ py: "xl" }}
      />
    );
  }

  if (requireStore && !activeStore) {
    return (
      <NoData
        withImage
        message="Belum ada cabang aktif yang dipilih"
        description={
          isOwner ? (
            <Button component={Link} href="/pengaturan/cabang" mt="sm" mx="auto">
              Kelola cabang
            </Button>
          ) : (
            "Pilih cabang pada bagian atas halaman"
          )
        }
        wrapperProps={{ py: "xl" }}
      />
    );
  }

  if (requireStore) {
    return children({ business: activeBusiness, store: activeStore! });
  }

  return children({ business: activeBusiness, store: activeStore });
}
