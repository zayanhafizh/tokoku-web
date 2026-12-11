"use client";

import { Button, Group, Select, Stack, TextInput } from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { modals } from "@mantine/modals";
import { IconPackage, IconPlus, IconSearch } from "@tabler/icons-react";
import { keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import PageTitle from "../../../../_components/PageTitle/PageTitle";
import RequireWorkspace from "../../../../_components/RequireWorkspace/RequireWorkspace";
import StickyPagination from "../../../../_components/StickyPagination/StickyPagination";
import { Business } from "../../../../../_types/tokoku/business.type";
import { ProductType } from "../../../../../_types/tokoku/enum.type";
import { PRODUCT_TYPE_LABEL, toSelectData } from "../../../../../_constants/enum-label.constant";
import ProductCreateModal from "../ProductCreateModal/ProductCreateModal";
import ProductItem from "../ProductItem/ProductItem";

export default function ProductList() {
  return (
    <Stack>
      <PageTitle
        icon={<IconPackage size={28} />}
        title="Produk"
        subtitle="Master Data"
        breadcrumbsItems={[{ title: "Master Data" }, { title: "Produk" }]}
      />

      <RequireWorkspace>
        {({ business }) => <ProductListContent business={business} />}
      </RequireWorkspace>
    </Stack>
  );
}

function ProductListContent({ business }: { business: Business }) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [type, setType] = useState<ProductType | null>(null);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [debouncedSearch] = useDebouncedValue(search, 400);

  const categoryQuery = useListQuery({
    service: "category",
    filter: { page: 1, perPage: 100, businessId: business.id },
  });

  const listQuery = useListQuery(
    {
      service: "product",
      filter: {
        page,
        perPage: 20,
        businessId: business.id,
        ...(type ? { type } : {}),
        ...(categoryId ? { categoryId } : {}),
        ...(debouncedSearch ? { name: { contains: debouncedSearch, mode: "insensitive" } } : {}),
      },
    },
    { placeholderData: keepPreviousData },
  );

  const items = listQuery.data?.data ?? [];

  const openCreateModal = () => {
    modals.open({
      title: "Tambah Produk",
      children: <ProductCreateModal business={business} />,
      size: "lg",
    });
  };

  return (
    <Stack>
      <Group gap="sm">
        <TextInput
          placeholder="Cari nama produk..."
          leftSection={<IconSearch size={16} />}
          value={search}
          onChange={(e) => {
            setSearch(e.currentTarget.value);
            setPage(1);
          }}
          w={{ base: "100%", sm: 260 }}
          style={{ flex: 1 }}
        />
        <Select
          placeholder="Semua jenis"
          data={toSelectData(PRODUCT_TYPE_LABEL)}
          value={type}
          onChange={(value) => {
            setType(value as ProductType | null);
            setPage(1);
          }}
          clearable
          w={{ base: "100%", sm: 160 }}
        />
        <Select
          placeholder="Semua kategori"
          data={(categoryQuery.data?.data ?? []).map((c) => ({ value: c.id, label: c.name }))}
          value={categoryId}
          onChange={(value) => {
            setCategoryId(value);
            setPage(1);
          }}
          clearable
          searchable
          w={{ base: "100%", sm: 180 }}
        />
        <Button leftSection={<IconPlus size={16} />} onClick={openCreateModal}>
          Tambah
        </Button>
      </Group>

      {listQuery.isLoading && <LoaderDots py="xl" />}

      {!listQuery.isLoading && items.length === 0 && (
        <NoData
          withImage
          message="Belum ada produk"
          description={
            debouncedSearch
              ? `Tidak ada hasil untuk "${debouncedSearch}"`
              : "Klik tombol Tambah untuk menambahkan produk atau jasa"
          }
          wrapperProps={{ py: "xl" }}
        />
      )}

      {items.map((item) => (
        <ProductItem key={item.id} item={item} business={business} />
      ))}

      <StickyPagination page={page} setPage={setPage} listQuery={listQuery} />
    </Stack>
  );
}
