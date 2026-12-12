"use client";

import { Button, Group, Select, Stack, TextInput } from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { modals } from "@mantine/modals";
import { IconPlus, IconSearch, IconUserShield } from "@tabler/icons-react";
import { keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import PageTitle from "../../../../_components/PageTitle/PageTitle";
import RequireSuperAdmin from "../../../../_components/RequireSuperAdmin/RequireSuperAdmin";
import StickyPagination from "../../../../_components/StickyPagination/StickyPagination";
import UserCreateModal from "../UserCreateModal/UserCreateModal";
import UserItem from "../UserItem/UserItem";

const STATUS_OPTIONS = [
  { value: "active", label: "Aktif" },
  { value: "inactive", label: "Nonaktif" },
];

const ROLE_OPTIONS = [
  { value: "superadmin", label: "Superadmin" },
  { value: "regular", label: "User biasa" },
];

export default function UserList() {
  return (
    <Stack>
      <PageTitle
        icon={<IconUserShield size={28} />}
        title="Kelola User"
        subtitle="Admin Sistem"
        breadcrumbsItems={[{ title: "Admin Sistem" }, { title: "Kelola User" }]}
      />

      <RequireSuperAdmin>{(currentUser) => <UserListContent currentUserId={currentUser.id} />}</RequireSuperAdmin>
    </Stack>
  );
}

function UserListContent({ currentUserId }: { currentUserId: string }) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebouncedValue(search, 400);
  const [status, setStatus] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);

  const listQuery = useListQuery(
    {
      service: "user",
      filter: {
        page,
        perPage: 20,
        ...(debouncedSearch ? { search: debouncedSearch } : {}),
        ...(status ? { isActive: status === "active" } : {}),
        ...(role ? { hasSystemRole: role === "superadmin" } : {}),
      },
    },
    { placeholderData: keepPreviousData },
  );

  const items = listQuery.data?.data ?? [];

  const openCreateModal = () => {
    modals.open({
      title: "Tambah User",
      children: <UserCreateModal />,
      size: "md",
    });
  };

  return (
    <Stack>
      <Group gap="sm">
        <TextInput
          placeholder="Cari nama atau email..."
          leftSection={<IconSearch size={16} />}
          value={search}
          onChange={(e) => {
            setSearch(e.currentTarget.value);
            setPage(1);
          }}
          w={{ base: "100%", sm: 280 }}
          style={{ flex: 1 }}
        />
        <Select
          placeholder="Semua status"
          data={STATUS_OPTIONS}
          value={status}
          onChange={(value) => {
            setStatus(value);
            setPage(1);
          }}
          clearable
          w={150}
        />
        <Select
          placeholder="Semua peran"
          data={ROLE_OPTIONS}
          value={role}
          onChange={(value) => {
            setRole(value);
            setPage(1);
          }}
          clearable
          w={150}
        />
        <Button leftSection={<IconPlus size={16} />} onClick={openCreateModal}>
          Tambah
        </Button>
      </Group>

      {listQuery.isLoading && <LoaderDots py="xl" />}

      {!listQuery.isLoading && items.length === 0 && (
        <NoData
          withImage
          message="User tidak ditemukan"
          description={debouncedSearch ? `Tidak ada hasil untuk "${debouncedSearch}"` : "Coba ubah filter"}
          wrapperProps={{ py: "xl" }}
        />
      )}

      {items.map((item) => (
        <UserItem key={item.id} item={item} isCurrentUser={item.id === currentUserId} />
      ))}

      <StickyPagination page={page} setPage={setPage} listQuery={listQuery} />
    </Stack>
  );
}
