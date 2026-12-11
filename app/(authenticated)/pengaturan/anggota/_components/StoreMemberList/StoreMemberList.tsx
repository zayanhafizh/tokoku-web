"use client";

import { Button, Group, Select, Stack } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconPlus, IconUsersGroup } from "@tabler/icons-react";
import { keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import { useWorkspace } from "../../../../../_hooks/use-workspace";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import PageTitle from "../../../../_components/PageTitle/PageTitle";
import RequireWorkspace from "../../../../_components/RequireWorkspace/RequireWorkspace";
import StickyPagination from "../../../../_components/StickyPagination/StickyPagination";
import { Business } from "../../../../../_types/tokoku/business.type";
import { Store } from "../../../../../_types/tokoku/store.type";
import StoreMemberCreateModal from "../StoreMemberCreateModal/StoreMemberCreateModal";
import StoreMemberItem from "../StoreMemberItem/StoreMemberItem";

export default function StoreMemberList() {
  return (
    <Stack>
      <PageTitle
        icon={<IconUsersGroup size={28} />}
        title="Anggota Cabang"
        subtitle="Pengaturan"
        breadcrumbsItems={[{ title: "Pengaturan" }, { title: "Anggota Cabang" }]}
      />

      <RequireWorkspace requireStore>
        {({ business, store }) => <StoreMemberListContent business={business} store={store} />}
      </RequireWorkspace>
    </Stack>
  );
}

function StoreMemberListContent({ business, store }: { business: Business; store: Store }) {
  const { stores } = useWorkspace();
  const [page, setPage] = useState(1);
  const [storeId, setStoreId] = useState(store.id);

  const listQuery = useListQuery(
    { service: "store-member", filter: { page, perPage: 20, storeId } },
    { placeholderData: keepPreviousData },
  );

  const items = listQuery.data?.data ?? [];

  const openCreateModal = () => {
    modals.open({
      title: "Tambah Anggota Cabang",
      children: <StoreMemberCreateModal business={business} stores={stores} defaultStoreId={storeId} />,
      size: "md",
    });
  };

  return (
    <Stack>
      <Group gap="sm">
        <Select
          aria-label="Cabang"
          data={stores.map((s) => ({ value: s.id, label: s.name }))}
          value={storeId}
          onChange={(value) => {
            if (value) setStoreId(value);
            setPage(1);
          }}
          allowDeselect={false}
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
          message="Belum ada anggota di cabang ini"
          description="Tambahkan karyawan dengan email akun Tokoku mereka"
          wrapperProps={{ py: "xl" }}
        />
      )}

      {items.map((item) => (
        <StoreMemberItem key={item.id} item={item} businessId={business.id} />
      ))}

      <StickyPagination page={page} setPage={setPage} listQuery={listQuery} />
    </Stack>
  );
}
