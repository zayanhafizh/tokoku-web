"use client";

import { Button, Group, Stack } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconPlus, IconStack2 } from "@tabler/icons-react";
import { keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import { useCustomQuery } from "../../../../_hooks/query/use-custom-query";
import { useListQuery } from "../../../../_hooks/query/use-list-query";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import ToggleButtonGroup from "@/app/_components/ToggleButtonGroup/ToggleButtonGroup";
import PageTitle from "../../../_components/PageTitle/PageTitle";
import RequireWorkspace from "../../../_components/RequireWorkspace/RequireWorkspace";
import StickyPagination from "../../../_components/StickyPagination/StickyPagination";
import { Business } from "../../../../_types/tokoku/business.type";
import { Store } from "../../../../_types/tokoku/store.type";
import { Stock } from "../../../../_types/tokoku/stock.type";
import { StandardResponse } from "../../../../_types/response.type";
import StockCreateModal from "../StockCreateModal/StockCreateModal";
import StockItem from "../StockItem/StockItem";

export default function StockList() {
  return (
    <Stack>
      <PageTitle
        icon={<IconStack2 size={28} />}
        title="Stok"
        subtitle="Persediaan cabang"
        breadcrumbsItems={[{ title: "Persediaan" }, { title: "Stok" }]}
      />

      <RequireWorkspace requireStore>
        {({ business, store }) =>
          business.enableStock ? (
            <StockListContent key={store.id} business={business} store={store} />
          ) : (
            <NoData
              withImage
              message="Manajemen stok belum aktif"
              description="Aktifkan lewat menu Pengaturan > Usaha"
              wrapperProps={{ py: "xl" }}
            />
          )
        }
      </RequireWorkspace>
    </Stack>
  );
}

function StockListContent({ business, store }: { business: Business; store: Store }) {
  const [page, setPage] = useState(1);
  const [view, setView] = useState<"all" | "low">("all");

  const listQuery = useListQuery(
    { service: "stock", filter: { page, perPage: 20, storeId: store.id } },
    { placeholderData: keepPreviousData, enabled: view === "all" },
  );

  const lowStockQuery = useCustomQuery<StandardResponse<Stock[]>>(
    "low-stock",
    { service: "stock", filter: { storeId: store.id } },
    { enabled: view === "low" },
  );

  const activeQuery = view === "all" ? listQuery : lowStockQuery;
  const items = (view === "all" ? listQuery.data?.data : lowStockQuery.data?.data) ?? [];

  const openCreateModal = () => {
    modals.open({
      title: `Tambah Stok ${store.name}`,
      children: <StockCreateModal business={business} store={store} />,
      size: "md",
    });
  };

  return (
    <Stack>
      <Group gap="sm" justify="space-between">
        <ToggleButtonGroup
          data={[
            { value: "all", label: "Semua" },
            { value: "low", label: "Stok menipis" },
          ]}
          value={view}
          onChange={setView}
        />
        <Button leftSection={<IconPlus size={16} />} onClick={openCreateModal}>
          Tambah
        </Button>
      </Group>

      {activeQuery.isLoading && <LoaderDots py="xl" />}

      {!activeQuery.isLoading && items.length === 0 && (
        <NoData
          withImage
          message={view === "low" ? "Tidak ada stok yang menipis" : "Belum ada data stok"}
          description={
            view === "low"
              ? "Semua barang masih di atas batas minimum"
              : "Tambahkan barang yang stoknya dilacak di cabang ini"
          }
          wrapperProps={{ py: "xl" }}
        />
      )}

      {items.map((item) => (
        <StockItem key={item.id} item={item} />
      ))}

      {view === "all" && <StickyPagination page={page} setPage={setPage} listQuery={listQuery} />}
    </Stack>
  );
}
