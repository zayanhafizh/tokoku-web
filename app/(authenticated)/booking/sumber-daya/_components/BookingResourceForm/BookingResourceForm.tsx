"use client";

import { Button, Group, NumberInput, Select, SimpleGrid, Stack, Switch, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { useState } from "react";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import RupiahInput from "@/app/_components/RupiahInput/RupiahInput";
import { Business } from "../../../../../_types/tokoku/business.type";
import { Store } from "../../../../../_types/tokoku/store.type";
import { BookingResourceType } from "../../../../../_types/tokoku/enum.type";
import {
  BOOKING_RESOURCE_TYPE_LABEL,
  toSelectData,
} from "../../../../../_constants/enum-label.constant";

export type BookingResourceFormValues = {
  name: string;
  type: BookingResourceType;
  productId: string | null;
  providerId: string | null;
  capacity: number | string;
  priceOverride: number | string;
  durationOverride: number | string;
  isActive: boolean;
};

type Props = {
  business: Business;
  store: Store;
  initialValues: BookingResourceFormValues;
  loading: boolean;
  onSubmit: (payload: Record<string, unknown>) => void;
};

export default function BookingResourceForm({
  business,
  store,
  initialValues,
  loading,
  onSubmit,
}: Props) {
  const [type, setType] = useState<BookingResourceType>(initialValues.type);

  const form = useForm<BookingResourceFormValues>({
    mode: "uncontrolled",
    initialValues,
    onValuesChange: (values) => setType(values.type),
    validate: {
      name: (v) => (v.trim().length < 1 ? "Nama tidak boleh kosong" : null),
      productId: (v) => (v ? null : "Layanan wajib dipilih"),
      providerId: (v, values) =>
        values.type === "PERSON" && !v ? "Sumber daya orang wajib punya penyedia jasa" : null,
    },
  });

  const productQuery = useListQuery({
    service: "product",
    filter: { page: 1, perPage: 100, businessId: business.id, type: { in: ["SERVICE", "RENTAL"] } },
  });

  const providerQuery = useListQuery({
    service: "service-provider",
    filter: { page: 1, perPage: 100, storeId: store.id },
  });

  const handleSubmit = (values: BookingResourceFormValues) => {
    onSubmit({
      name: values.name.trim(),
      type: values.type,
      productId: values.productId,
      providerId: values.providerId,
      capacity: Number(values.capacity || 1),
      priceOverride: values.priceOverride === "" ? null : Number(values.priceOverride),
      durationOverride: values.durationOverride === "" ? null : Number(values.durationOverride),
      isActive: values.isActive,
    });
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <SimpleGrid cols={{ base: 1, sm: 2 }}>
          <TextInput
            label="Nama"
            placeholder="Contoh: Kursi 1, Kamar 101"
            withAsterisk
            key={form.key("name")}
            {...form.getInputProps("name")}
          />
          <Select
            label="Jenis"
            data={toSelectData(BOOKING_RESOURCE_TYPE_LABEL)}
            allowDeselect={false}
            withAsterisk
            key={form.key("type")}
            {...form.getInputProps("type")}
          />
          <Select
            label="Layanan"
            description="Produk jasa atau sewa yang dijual lewat sumber daya ini."
            placeholder="Pilih layanan"
            data={(productQuery.data?.data ?? []).map((p) => ({ value: p.id, label: p.name }))}
            searchable
            nothingFoundMessage="Belum ada produk jasa atau sewa"
            withAsterisk
            key={form.key("productId")}
            {...form.getInputProps("productId")}
          />
          <Select
            label="Penyedia jasa"
            description={type === "PERSON" ? "Wajib untuk jenis orang." : "Opsional."}
            placeholder="Tanpa penyedia"
            data={(providerQuery.data?.data ?? []).map((p) => ({
              value: p.id,
              label: p.displayName,
            }))}
            clearable
            withAsterisk={type === "PERSON"}
            key={form.key("providerId")}
            {...form.getInputProps("providerId")}
          />
          <NumberInput
            label="Kapasitas"
            description="Jumlah booking yang boleh bersamaan."
            min={1}
            allowDecimal={false}
            key={form.key("capacity")}
            {...form.getInputProps("capacity")}
          />
          <NumberInput
            label="Durasi khusus (menit)"
            description="Kosongkan untuk memakai durasi layanan."
            min={1}
            allowDecimal={false}
            key={form.key("durationOverride")}
            {...form.getInputProps("durationOverride")}
          />
          <RupiahInput
            label="Harga khusus"
            description="Kosongkan untuk memakai harga layanan."
            key={form.key("priceOverride")}
            {...form.getInputProps("priceOverride")}
          />
        </SimpleGrid>
        <Switch
          label="Aktif"
          key={form.key("isActive")}
          {...form.getInputProps("isActive", { type: "checkbox" })}
        />
        <Group justify="flex-end">
          <Button variant="default" onClick={() => modals.closeAll()}>
            Batal
          </Button>
          <Button type="submit" loading={loading}>
            Simpan
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
