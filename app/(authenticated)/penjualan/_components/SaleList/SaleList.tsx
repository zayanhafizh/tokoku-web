"use client";

import { Group, Select, Stack, TextInput } from "@mantine/core";
import { DatePickerInput, DatesRangeValue } from "@mantine/dates";
import { useDebouncedValue } from "@mantine/hooks";
import { IconCalendar, IconReceipt, IconSearch } from "@tabler/icons-react";
import { keepPreviousData } from "@tanstack/react-query";
import dayjs from "dayjs";
import { useState } from "react";
import { useListQuery } from "../../../../_hooks/query/use-list-query";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import PageTitle from "../../../_components/PageTitle/PageTitle";
import RequireWorkspace from "../../../_components/RequireWorkspace/RequireWorkspace";
import StickyPagination from "../../../_components/StickyPagination/StickyPagination";
import { Store } from "../../../../_types/tokoku/store.type";
import { SaleStatus } from "../../../../_types/tokoku/enum.type";
import { SALE_STATUS_LABEL, toSelectData } from "../../../../_constants/enum-label.constant";
import SaleItem from "../SaleItem/SaleItem";

export default function SaleList() {
  return (
    <Stack>
      <PageTitle
        icon={<IconReceipt size={28} />}
        title="Penjualan"
        subtitle="Riwayat transaksi"
        breadcrumbsItems={[{ title: "Transaksi" }, { title: "Penjualan" }]}
      />

      <RequireWorkspace requireStore>
        {({ store }) => <SaleListContent key={store.id} store={store} />}
      </RequireWorkspace>
    </Stack>
  );
}

function SaleListContent({ store }: { store: Store }) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<SaleStatus | null>(null);
  const [range, setRange] = useState<DatesRangeValue<string>>([null, null]);
  const [debouncedSearch] = useDebouncedValue(search, 400);

  const [from, to] = range;

  const listQuery = useListQuery(
    {
      service: "sale",
      filter: {
        page,
        perPage: 20,
        storeId: store.id,
        ...(status ? { status } : {}),
        ...(debouncedSearch
          ? { invoiceNo: { contains: debouncedSearch, mode: "insensitive" } }
          : {}),
        ...(from
          ? {
              createdAt: {
                gte: dayjs(from).startOf("day").toISOString(),
                lt: dayjs(to ?? from).add(1, "day").startOf("day").toISOString(),
              },
            }
          : {}),
      },
    },
    { placeholderData: keepPreviousData },
  );

  const items = listQuery.data?.data ?? [];

  return (
    <Stack>
      <Group gap="sm">
        <TextInput
          placeholder="Cari no. invoice..."
          leftSection={<IconSearch size={16} />}
          value={search}
          onChange={(e) => {
            setSearch(e.currentTarget.value);
            setPage(1);
          }}
          style={{ flex: 1 }}
          miw={200}
        />
        <DatePickerInput
          type="range"
          placeholder="Rentang tanggal"
          leftSection={<IconCalendar size={16} />}
          value={range}
          onChange={(value) => {
            setRange(value);
            setPage(1);
          }}
          clearable
          valueFormat="D MMM YYYY"
          miw={220}
        />
        <Select
          placeholder="Semua status"
          data={toSelectData(SALE_STATUS_LABEL)}
          value={status}
          onChange={(value) => {
            setStatus(value as SaleStatus | null);
            setPage(1);
          }}
          clearable
          w={160}
        />
      </Group>

      {listQuery.isLoading && <LoaderDots py="xl" />}

      {!listQuery.isLoading && items.length === 0 && (
        <NoData
          withImage
          message="Belum ada transaksi"
          description="Transaksi dari menu Kasir akan muncul di sini"
          wrapperProps={{ py: "xl" }}
        />
      )}

      {items.map((item) => (
        <SaleItem key={item.id} item={item} />
      ))}

      <StickyPagination page={page} setPage={setPage} listQuery={listQuery} />
    </Stack>
  );
}
