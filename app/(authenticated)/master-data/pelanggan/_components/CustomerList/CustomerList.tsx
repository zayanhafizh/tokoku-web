"use client";

import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { modals } from "@mantine/modals";
import { IconUsers, IconPlus, IconSearch } from "@tabler/icons-react";
import { keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import PageTitle from "../../../../_components/PageTitle/PageTitle";
import RequireWorkspace from "../../../../_components/RequireWorkspace/RequireWorkspace";
import StickyPagination from "../../../../_components/StickyPagination/StickyPagination";
import { Business } from "../../../../../_types/tokoku/business.type";
import CustomerCreateModal from "../CustomerCreateModal/CustomerCreateModal";
import CustomerItem from "../CustomerItem/CustomerItem";

export default function CustomerList() {
  return (
    <Stack>
      <PageTitle
        icon={<IconUsers size={28} />}
        title="Pelanggan"
        subtitle="Master Data"
        breadcrumbsItems={[{ title: "Master Data" }, { title: "Pelanggan" }]}
      />

      <RequireWorkspace>{({ business }) => <CustomerListContent business={business} />}</RequireWorkspace>
    </Stack>
  );
}

function CustomerListContent({ business }: { business: Business }) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebouncedValue(search, 400);

  const listQuery = useListQuery(
    {
      service: "customer",
      filter: {
        page,
        perPage: 20,
        businessId: business.id,
        ...(debouncedSearch ? { name: { contains: debouncedSearch, mode: "insensitive" } } : {}),
      },
    },
    { placeholderData: keepPreviousData },
  );

  const items = listQuery.data?.data ?? [];

  const openCreateModal = () => {
    modals.open({
      title: "Tambah Pelanggan",
      children: <CustomerCreateModal businessId={business.id} />,
      size: "md",
    });
  };

  return (
    <Stack>
      <Group gap="sm">
        <TextInput
          placeholder="Cari nama pelanggan..."
          leftSection={<IconSearch size={16} />}
          value={search}
          onChange={(e) => {
            setSearch(e.currentTarget.value);
            setPage(1);
          }}
          w={{ base: "100%", sm: 300 }}
          style={{ flex: 1 }}
        />
        <Button leftSection={<IconPlus size={16} />} onClick={openCreateModal}>
          Tambah
        </Button>
      </Group>

      {listQuery.isLoading && <LoaderDots py="xl" />}

      {!listQuery.isLoading && items.length === 0 && (
        <NoData
          withImage
          message="Belum ada data pelanggan"
          description={
            debouncedSearch
              ? `Tidak ada hasil untuk "${debouncedSearch}"`
              : "Klik tombol Tambah untuk menambahkan pelanggan baru"
          }
          wrapperProps={{ py: "xl" }}
        />
      )}

      {items.map((item) => (
        <CustomerItem key={item.id} item={item} />
      ))}

      <StickyPagination page={page} setPage={setPage} listQuery={listQuery} />
    </Stack>
  );
}
