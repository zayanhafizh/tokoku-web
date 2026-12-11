"use client";

import React from "react";
import NoData from "@/app/_components/NoData/NoData";
import RequireWorkspace from "../RequireWorkspace/RequireWorkspace";
import { Business } from "../../../_types/tokoku/business.type";
import { Store } from "../../../_types/tokoku/store.type";

type Props = {
  children: (workspace: { business: Business; store: Store }) => React.ReactNode;
};

export default function BookingFeatureGuard({ children }: Props) {
  return (
    <RequireWorkspace requireStore>
      {({ business, store }) =>
        business.enableBooking ? (
          children({ business, store })
        ) : (
          <NoData
            withImage
            message="Fitur booking belum aktif"
            description="Aktifkan lewat menu Pengaturan > Usaha"
            wrapperProps={{ py: "xl" }}
          />
        )
      }
    </RequireWorkspace>
  );
}
