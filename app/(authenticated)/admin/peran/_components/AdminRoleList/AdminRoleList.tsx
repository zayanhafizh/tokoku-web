"use client";

import { Button, Group, Select, Stack, TextInput } from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { modals } from "@mantine/modals";
import { IconPlus, IconSearch, IconShieldLock } from "@tabler/icons-react";
import { keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import { useWorkspace } from "../../../../../_hooks/use-workspace";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import PageTitle from "../../../../_components/PageTitle/PageTitle";
import RequireSuperAdmin from "../../../../_components/RequireSuperAdmin/RequireSuperAdmin";
import StickyPagination from "../../../../_components/StickyPagination/StickyPagination";
import RoleCreateModal from "../../../../pengaturan/peran/_components/RoleCreateModal/RoleCreateModal";
import RoleItem from "../../../../pengaturan/peran/_components/RoleItem/RoleItem";
import SuperAdminRoleItem from "../SuperAdminRoleItem/SuperAdminRoleItem";

export default function AdminRoleList() {
  return (
    <Stack>
      <PageTitle
        icon={<IconShieldLock size={28} />}
        title="Hak Akses & Peran"
        subtitle="Admin Sistem"
        breadcrumbsItems={[{ title: "Admin Sistem" }, { title: "Hak Akses & Peran" }]}
      />

      <RequireSuperAdmin>{() => <AdminRoleListContent />}</RequireSuperAdmin>
    </Stack>
  );
}

function AdminRoleListContent() {
  const { businesses } = useWorkspace();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebouncedValue(search, 400);
  const [businessId, setBusinessId] = useState<string | null>(null);

  const businessOptions = businesses.map((business) => ({ value: business.id, label: business.name }));

  const listQuery = useListQuery(
    {
      service: "role",
      filter: {
        page,
        perPage: 20,
        ...(businessId ? { businessId } : {}),
        ...(debouncedSearch ? { search: debouncedSearch } : {}),
      },
    },
    { placeholderData: keepPreviousData },
  );

  const items = listQuery.data?.data ?? [];
  const showSuperAdminRole =
    !businessId && page === 1 && "super admin".includes(debouncedSearch.trim().toLowerCase());

  const openCreateModal = () => {
    modals.open({
      title: "Tambah Peran",
      children: <RoleCreateModal businessId={businessId ?? undefined} businessOptions={businessOptions} />,
      size: "xl",
    });
  };

  return (
    <Stack>
      <Group gap="sm">
        <TextInput
          placeholder="Cari nama peran atau nama usaha..."
          leftSection={<IconSearch size={16} />}
          value={search}
          onChange={(e) => {
            setSearch(e.currentTarget.value);
            setPage(1);
          }}
          w={{ base: "100%", sm: 300 }}
          style={{ flex: 1 }}
        />
        <Select
          placeholder="Semua usaha"
          data={businessOptions}
          value={businessId}
          onChange={(value) => {
            setBusinessId(value);
            setPage(1);
          }}
          searchable
          clearable
          w={220}
        />
        <Button leftSection={<IconPlus size={16} />} onClick={openCreateModal} disabled={businessOptions.length === 0}>
          Tambah
        </Button>
      </Group>

      {listQuery.isLoading && <LoaderDots py="xl" />}

      {showSuperAdminRole && <SuperAdminRoleItem />}

      {!listQuery.isLoading && items.length === 0 && !showSuperAdminRole && (
        <NoData
          withImage
          message="Peran tidak ditemukan"
          description={debouncedSearch ? `Tidak ada hasil untuk "${debouncedSearch}"` : "Belum ada peran"}
          wrapperProps={{ py: "xl" }}
        />
      )}

      {items.map((item) => (
        <RoleItem key={item.id} item={item} showBusiness />
      ))}

      <StickyPagination page={page} setPage={setPage} listQuery={listQuery} />
    </Stack>
  );
}
