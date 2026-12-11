"use client";

import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { modals } from "@mantine/modals";
import { IconBuildingWarehouse, IconPlus, IconSearch } from "@tabler/icons-react";
import { keepPreviousData } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import { useCurrentUser } from "../../../../../_hooks/use-current-user";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import PageTitle from "../../../../_components/PageTitle/PageTitle";
import StickyPagination from "../../../../_components/StickyPagination/StickyPagination";
import BusinessCreateModal from "../BusinessCreateModal/BusinessCreateModal";
import BusinessItem from "../BusinessItem/BusinessItem";

export default function BusinessList() {
  const { data: session } = useSession();
  const { isSuperAdmin } = useCurrentUser();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebouncedValue(search, 400);

  const listQuery = useListQuery(
    {
      service: "business",
      filter: {
        page,
        perPage: 20,
        ...(debouncedSearch ? { name: { contains: debouncedSearch, mode: "insensitive" } } : {}),
      },
    },
    { enabled: !!session, placeholderData: keepPreviousData },
  );

  const items = listQuery.data?.data ?? [];

  const openCreateModal = () => {
    modals.open({
      title: "Tambah Usaha",
      children: <BusinessCreateModal />,
      size: "md",
    });
  };

  return (
    <Stack>
      <PageTitle
        icon={<IconBuildingWarehouse size={28} />}
        title="Usaha"
        subtitle="Pengaturan"
        breadcrumbsItems={[{ title: "Pengaturan" }, { title: "Usaha" }]}
      />

      <Group gap="sm">
        <TextInput
          placeholder="Cari nama usaha..."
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
          message="Belum ada usaha"
          description={
            debouncedSearch
              ? `Tidak ada hasil untuk "${debouncedSearch}"`
              : "Klik tombol Tambah untuk membuat usaha pertama Anda"
          }
          wrapperProps={{ py: "xl" }}
        />
      )}

      {items.map((item) => (
        <BusinessItem
          key={item.id}
          item={item}
          isOwner={item.ownerId === session?.user?.id}
          canManage={isSuperAdmin || item.ownerId === session?.user?.id}
        />
      ))}

      <StickyPagination page={page} setPage={setPage} listQuery={listQuery} />
    </Stack>
  );
}
