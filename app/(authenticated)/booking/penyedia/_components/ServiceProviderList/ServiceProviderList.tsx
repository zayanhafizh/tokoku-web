"use client";

import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { modals } from "@mantine/modals";
import { IconPlus, IconSearch, IconUserStar } from "@tabler/icons-react";
import { keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import PageTitle from "../../../../_components/PageTitle/PageTitle";
import BookingFeatureGuard from "../../../../_components/BookingFeatureGuard/BookingFeatureGuard";
import StickyPagination from "../../../../_components/StickyPagination/StickyPagination";
import { Store } from "../../../../../_types/tokoku/store.type";
import ServiceProviderCreateModal from "../ServiceProviderCreateModal/ServiceProviderCreateModal";
import ServiceProviderItem from "../ServiceProviderItem/ServiceProviderItem";

export default function ServiceProviderList() {
  return (
    <Stack>
      <PageTitle
        icon={<IconUserStar size={28} />}
        title="Penyedia Jasa"
        subtitle="Booking"
        breadcrumbsItems={[{ title: "Booking", href: "/booking" }, { title: "Penyedia Jasa" }]}
      />

      <BookingFeatureGuard>
        {({ store }) => <ServiceProviderListContent key={store.id} store={store} />}
      </BookingFeatureGuard>
    </Stack>
  );
}

function ServiceProviderListContent({ store }: { store: Store }) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebouncedValue(search, 400);

  const listQuery = useListQuery(
    {
      service: "service-provider",
      filter: {
        page,
        perPage: 20,
        storeId: store.id,
        ...(debouncedSearch
          ? { displayName: { contains: debouncedSearch, mode: "insensitive" } }
          : {}),
      },
    },
    { placeholderData: keepPreviousData },
  );

  const items = listQuery.data?.data ?? [];

  const openCreateModal = () => {
    modals.open({
      title: "Tambah Penyedia Jasa",
      children: <ServiceProviderCreateModal storeId={store.id} />,
      size: "md",
    });
  };

  return (
    <Stack>
      <Group gap="sm">
        <TextInput
          placeholder="Cari nama penyedia..."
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
          message="Belum ada penyedia jasa"
          description="Penyedia jasa adalah orang yang melayani booking, misalnya stylist atau terapis"
          wrapperProps={{ py: "xl" }}
        />
      )}

      {items.map((item) => (
        <ServiceProviderItem key={item.id} item={item} />
      ))}

      <StickyPagination page={page} setPage={setPage} listQuery={listQuery} />
    </Stack>
  );
}
