"use client";

import { Button, Group, Select, SimpleGrid, Stack, Textarea } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { useDebouncedValue } from "@mantine/hooks";
import { modals } from "@mantine/modals";
import dayjs from "dayjs";
import { useState } from "react";
import { useListQuery } from "../../../../_hooks/query/use-list-query";
import { usePostMutation } from "../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../_libs/mutation";
import RupiahInput from "@/app/_components/RupiahInput/RupiahInput";
import { Business } from "../../../../_types/tokoku/business.type";
import { Store } from "../../../../_types/tokoku/store.type";
import { DepositStatus } from "../../../../_types/tokoku/enum.type";
import { DEPOSIT_STATUS_LABEL, toSelectData } from "../../../../_constants/enum-label.constant";
import { toNumber } from "../../../../_helpers/number.helper";

type FormValues = {
  customerId: string | null;
  bookingResourceId: string | null;
  startAt: string | null;
  endAt: string | null;
  depositAmount: number | string;
  depositStatus: DepositStatus;
  notes: string;
};

type Props = {
  business: Business;
  store: Store;
  defaultDate: string | null;
};

export default function BookingCreateModal({ business, store, defaultDate }: Props) {
  const [customerSearch, setCustomerSearch] = useState("");
  const [debouncedCustomerSearch] = useDebouncedValue(customerSearch, 300);

  const defaultStart = dayjs(defaultDate ?? undefined)
    .hour(Math.max(dayjs().hour() + 1, 9))
    .minute(0)
    .second(0)
    .format("YYYY-MM-DD HH:mm:ss");

  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: {
      customerId: null,
      bookingResourceId: null,
      startAt: defaultStart,
      endAt: null,
      depositAmount: "",
      depositStatus: "NONE",
      notes: "",
    },
    validate: {
      customerId: (v) => (v ? null : "Pelanggan wajib dipilih"),
      bookingResourceId: (v) => (v ? null : "Sumber daya wajib dipilih"),
      startAt: (v) => (v ? null : "Waktu mulai wajib diisi"),
      endAt: (v, values) =>
        v && values.startAt && !dayjs(v).isAfter(dayjs(values.startAt))
          ? "Waktu selesai harus setelah waktu mulai"
          : null,
    },
  });

  const customerQuery = useListQuery({
    service: "customer",
    filter: {
      page: 1,
      perPage: 20,
      businessId: business.id,
      ...(debouncedCustomerSearch
        ? { name: { contains: debouncedCustomerSearch, mode: "insensitive" } }
        : {}),
    },
  });

  const resourceQuery = useListQuery({
    service: "booking-resource",
    filter: { page: 1, perPage: 100, storeId: store.id, isActive: true },
  });

  const mutation = usePostMutation({ service: "booking" }, {}, [
    { service: "booking", method: "list" },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: {
        storeId: store.id,
        customerId: values.customerId,
        bookingResourceId: values.bookingResourceId,
        startAt: dayjs(values.startAt).toISOString(),
        ...(values.endAt ? { endAt: dayjs(values.endAt).toISOString() } : {}),
        ...(values.depositAmount !== ""
          ? { depositAmount: toNumber(values.depositAmount), depositStatus: values.depositStatus }
          : {}),
        ...(values.notes.trim() ? { notes: values.notes.trim() } : {}),
      },
      mutation,
      notifOnSuccess: () => ({ title: "Berhasil", message: "Booking berhasil dibuat" }),
      notifOnError: { title: "Gagal membuat booking" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <Select
          label="Pelanggan"
          placeholder="Cari pelanggan"
          data={(customerQuery.data?.data ?? []).map((c) => ({
            value: c.id,
            label: c.phone ? `${c.name} (${c.phone})` : c.name,
          }))}
          searchable
          searchValue={customerSearch}
          onSearchChange={setCustomerSearch}
          nothingFoundMessage="Tambahkan pelanggan di menu Master Data"
          withAsterisk
          key={form.key("customerId")}
          {...form.getInputProps("customerId")}
        />
        <Select
          label="Sumber daya"
          placeholder="Pilih yang dipesan"
          data={(resourceQuery.data?.data ?? []).map((r) => ({
            value: r.id,
            label: `${r.name} • ${r.product.name}${r.provider ? ` (${r.provider.displayName})` : ""}`,
          }))}
          searchable
          nothingFoundMessage="Belum ada sumber daya aktif"
          withAsterisk
          key={form.key("bookingResourceId")}
          {...form.getInputProps("bookingResourceId")}
        />
        <SimpleGrid cols={{ base: 1, sm: 2 }}>
          <DateTimePicker
            label="Mulai"
            valueFormat="D MMM YYYY HH:mm"
            withAsterisk
            key={form.key("startAt")}
            {...form.getInputProps("startAt")}
          />
          <DateTimePicker
            label="Selesai"
            description="Kosongkan untuk dihitung dari durasi layanan."
            valueFormat="D MMM YYYY HH:mm"
            clearable
            key={form.key("endAt")}
            {...form.getInputProps("endAt")}
          />
          <RupiahInput
            label="Deposit"
            key={form.key("depositAmount")}
            {...form.getInputProps("depositAmount")}
          />
          <Select
            label="Status deposit"
            data={toSelectData(DEPOSIT_STATUS_LABEL)}
            allowDeselect={false}
            key={form.key("depositStatus")}
            {...form.getInputProps("depositStatus")}
          />
        </SimpleGrid>
        <Textarea label="Catatan" rows={2} key={form.key("notes")} {...form.getInputProps("notes")} />
        <Group justify="flex-end">
          <Button variant="default" onClick={() => modals.closeAll()}>
            Batal
          </Button>
          <Button type="submit" loading={mutation.isPending}>
            Simpan
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
