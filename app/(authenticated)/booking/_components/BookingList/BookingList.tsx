"use client";

import { Button, Group, Select, Stack } from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { modals } from "@mantine/modals";
import { IconCalendar, IconCalendarTime, IconPlus } from "@tabler/icons-react";
import { keepPreviousData } from "@tanstack/react-query";
import dayjs from "dayjs";
import { useState } from "react";
import { useListQuery } from "../../../../_hooks/query/use-list-query";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import PageTitle from "../../../_components/PageTitle/PageTitle";
import BookingFeatureGuard from "../../../_components/BookingFeatureGuard/BookingFeatureGuard";
import StickyPagination from "../../../_components/StickyPagination/StickyPagination";
import { Business } from "../../../../_types/tokoku/business.type";
import { Store } from "../../../../_types/tokoku/store.type";
import { BookingStatus } from "../../../../_types/tokoku/enum.type";
import { BOOKING_STATUS_LABEL, toSelectData } from "../../../../_constants/enum-label.constant";
import BookingCreateModal from "../BookingCreateModal/BookingCreateModal";
import BookingItem from "../BookingItem/BookingItem";

export default function BookingList() {
  return (
    <Stack>
      <PageTitle
        icon={<IconCalendarTime size={28} />}
        title="Jadwal Booking"
        subtitle="Booking"
        breadcrumbsItems={[{ title: "Booking" }, { title: "Jadwal" }]}
      />

      <BookingFeatureGuard>
        {({ business, store }) => (
          <BookingListContent key={store.id} business={business} store={store} />
        )}
      </BookingFeatureGuard>
    </Stack>
  );
}

function BookingListContent({ business, store }: { business: Business; store: Store }) {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<BookingStatus | null>(null);
  const [date, setDate] = useState<string | null>(dayjs().format("YYYY-MM-DD"));

  const listQuery = useListQuery(
    {
      service: "booking",
      filter: {
        page,
        perPage: 20,
        storeId: store.id,
        orderBy: [{ startAt: "asc" }],
        ...(status ? { status } : {}),
        ...(date
          ? {
              startAt: {
                gte: dayjs(date).startOf("day").toISOString(),
                lt: dayjs(date).add(1, "day").startOf("day").toISOString(),
              },
            }
          : {}),
      },
    },
    { placeholderData: keepPreviousData },
  );

  const items = listQuery.data?.data ?? [];

  const openCreateModal = () => {
    modals.open({
      title: "Buat Booking",
      children: <BookingCreateModal business={business} store={store} defaultDate={date} />,
      size: "lg",
    });
  };

  return (
    <Stack>
      <Group gap="sm">
        <DatePickerInput
          placeholder="Semua tanggal"
          leftSection={<IconCalendar size={16} />}
          value={date}
          onChange={(value) => {
            setDate(value);
            setPage(1);
          }}
          clearable
          valueFormat="dddd, D MMM YYYY"
          miw={240}
        />
        <Select
          placeholder="Semua status"
          data={toSelectData(BOOKING_STATUS_LABEL)}
          value={status}
          onChange={(value) => {
            setStatus(value as BookingStatus | null);
            setPage(1);
          }}
          clearable
          w={180}
        />
        <Button leftSection={<IconPlus size={16} />} onClick={openCreateModal} ml="auto">
          Buat booking
        </Button>
      </Group>

      {listQuery.isLoading && <LoaderDots py="xl" />}

      {!listQuery.isLoading && items.length === 0 && (
        <NoData
          withImage
          message="Tidak ada booking"
          description={date ? "Belum ada booking pada tanggal ini" : "Belum ada booking"}
          wrapperProps={{ py: "xl" }}
        />
      )}

      {items.map((item) => (
        <BookingItem key={item.id} item={item} />
      ))}

      <StickyPagination page={page} setPage={setPage} listQuery={listQuery} />
    </Stack>
  );
}
