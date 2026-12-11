"use client";

import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { modals } from "@mantine/modals";
import { IconDoor, IconPlus, IconSearch } from "@tabler/icons-react";
import { keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import PageTitle from "../../../../_components/PageTitle/PageTitle";
import BookingFeatureGuard from "../../../../_components/BookingFeatureGuard/BookingFeatureGuard";
import StickyPagination from "../../../../_components/StickyPagination/StickyPagination";
import { Business } from "../../../../../_types/tokoku/business.type";
import { Store } from "../../../../../_types/tokoku/store.type";
import BookingResourceCreateModal from "../BookingResourceCreateModal/BookingResourceCreateModal";
import BookingResourceItem from "../BookingResourceItem/BookingResourceItem";

export default function BookingResourceList() {
  return (
    <Stack>
      <PageTitle
        icon={<IconDoor size={28} />}
        title="Sumber Daya"
        subtitle="Booking"
        breadcrumbsItems={[{ title: "Booking", href: "/booking" }, { title: "Sumber Daya" }]}
      />

      <BookingFeatureGuard>
        {({ business, store }) => (
          <BookingResourceListContent key={store.id} business={business} store={store} />
        )}
      </BookingFeatureGuard>
    </Stack>
  );
}

function BookingResourceListContent({ business, store }: { business: Business; store: Store }) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebouncedValue(search, 400);

  const listQuery = useListQuery(
    {
      service: "booking-resource",
      filter: {
        page,
        perPage: 20,
        storeId: store.id,
        ...(debouncedSearch ? { name: { contains: debouncedSearch, mode: "insensitive" } } : {}),
      },
    },
    { placeholderData: keepPreviousData },
  );

  const items = listQuery.data?.data ?? [];

  const openCreateModal = () => {
    modals.open({
      title: "Tambah Sumber Daya",
      children: <BookingResourceCreateModal business={business} store={store} />,
      size: "lg",
    });
  };

  return (
    <Stack>
      <Group gap="sm">
        <TextInput
          placeholder="Cari nama sumber daya..."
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
          message="Belum ada sumber daya"
          description="Sumber daya adalah hal yang bisa dipesan: kursi stylist, kamar, mobil, dan sebagainya"
          wrapperProps={{ py: "xl" }}
        />
      )}

      {items.map((item) => (
        <BookingResourceItem key={item.id} item={item} business={business} store={store} />
      ))}

      <StickyPagination page={page} setPage={setPage} listQuery={listQuery} />
    </Stack>
  );
}
