"use client";

import {
  Button,
  Group,
  NumberInput,
  Select,
  SimpleGrid,
  Stack,
  Switch,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { useState } from "react";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import RupiahInput from "@/app/_components/RupiahInput/RupiahInput";
import { Business } from "../../../../../_types/tokoku/business.type";
import { PricingUnit, ProductType } from "../../../../../_types/tokoku/enum.type";
import {
  PRICING_UNIT_LABEL,
  PRODUCT_TYPE_LABEL,
  toSelectData,
} from "../../../../../_constants/enum-label.constant";

export type ProductFormValues = {
  sku: string;
  name: string;
  type: ProductType;
  categoryId: string | null;
  pricingUnit: PricingUnit;
  price: number | string;
  costPrice: number | string;
  unit: string;
  durationMinutes: number | string;
  trackStock: boolean;
};

type Props = {
  business: Business;
  initialValues: ProductFormValues;
  loading: boolean;
  onSubmit: (payload: Record<string, unknown>) => void;
};

export default function ProductForm({ business, initialValues, loading, onSubmit }: Props) {
  const [type, setType] = useState<ProductType>(initialValues.type);

  const form = useForm<ProductFormValues>({
    mode: "uncontrolled",
    initialValues,
    onValuesChange: (values) => setType(values.type),
    validate: {
      sku: (v) => (v.trim().length < 1 ? "SKU tidak boleh kosong" : null),
      name: (v) => (v.trim().length < 1 ? "Nama tidak boleh kosong" : null),
      price: (v) => (v === "" ? "Harga wajib diisi" : null),
    },
  });

  const categoryQuery = useListQuery({
    service: "category",
    filter: { page: 1, perPage: 100, businessId: business.id },
  });

  const handleSubmit = (values: ProductFormValues) => {
    const isGoods = values.type === "GOODS";

    onSubmit({
      sku: values.sku.trim(),
      name: values.name.trim(),
      type: values.type,
      categoryId: values.categoryId,
      pricingUnit: values.pricingUnit,
      price: Number(values.price),
      costPrice: Number(values.costPrice || 0),
      unit: values.unit.trim(),
      durationMinutes: !isGoods && values.durationMinutes !== "" ? Number(values.durationMinutes) : null,
      trackStock: isGoods && business.enableStock ? values.trackStock : false,
    });
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <SimpleGrid cols={{ base: 1, sm: 2 }}>
          <TextInput
            label="SKU"
            description="Kode unik per usaha, otomatis huruf kapital."
            placeholder="KOPI-001"
            withAsterisk
            key={form.key("sku")}
            {...form.getInputProps("sku")}
          />
          <TextInput
            label="Nama"
            placeholder="Kopi Susu"
            withAsterisk
            key={form.key("name")}
            {...form.getInputProps("name")}
          />
          <Select
            label="Jenis"
            data={toSelectData(PRODUCT_TYPE_LABEL)}
            allowDeselect={false}
            withAsterisk
            key={form.key("type")}
            {...form.getInputProps("type")}
          />
          <Select
            label="Kategori"
            placeholder="Tanpa kategori"
            data={(categoryQuery.data?.data ?? []).map((c) => ({ value: c.id, label: c.name }))}
            clearable
            searchable
            key={form.key("categoryId")}
            {...form.getInputProps("categoryId")}
          />
          <RupiahInput
            label="Harga jual"
            withAsterisk
            key={form.key("price")}
            {...form.getInputProps("price")}
          />
          <RupiahInput
            label="Harga modal"
            key={form.key("costPrice")}
            {...form.getInputProps("costPrice")}
          />
          <Select
            label="Satuan harga"
            data={toSelectData(PRICING_UNIT_LABEL)}
            allowDeselect={false}
            key={form.key("pricingUnit")}
            {...form.getInputProps("pricingUnit")}
          />
          <TextInput
            label="Satuan barang"
            placeholder="pcs, gelas, kg"
            key={form.key("unit")}
            {...form.getInputProps("unit")}
          />
          {type !== "GOODS" && (
            <NumberInput
              label="Durasi (menit)"
              description="Dipakai untuk menghitung jam selesai booking."
              min={1}
              allowDecimal={false}
              key={form.key("durationMinutes")}
              {...form.getInputProps("durationMinutes")}
            />
          )}
        </SimpleGrid>

        {type === "GOODS" && business.enableStock && (
          <Switch
            label="Lacak stok"
            description="Stok berkurang otomatis setiap barang ini terjual."
            key={form.key("trackStock")}
            {...form.getInputProps("trackStock", { type: "checkbox" })}
          />
        )}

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
