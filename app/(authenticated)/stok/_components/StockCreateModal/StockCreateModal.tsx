"use client";

import { Button, Group, NumberInput, Select, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { useListQuery } from "../../../../_hooks/query/use-list-query";
import { usePostMutation } from "../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../_libs/mutation";
import { Business } from "../../../../_types/tokoku/business.type";
import { Store } from "../../../../_types/tokoku/store.type";
import { toNumber } from "../../../../_helpers/number.helper";

type FormValues = {
  productId: string | null;
  quantity: number | string;
  minQuantity: number | string;
  note: string;
};

type Props = {
  business: Business;
  store: Store;
};

export default function StockCreateModal({ business, store }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { productId: null, quantity: 0, minQuantity: 0, note: "" },
    validate: {
      productId: (v) => (v ? null : "Produk wajib dipilih"),
    },
  });

  const productQuery = useListQuery({
    service: "product",
    filter: { page: 1, perPage: 100, businessId: business.id, type: "GOODS", trackStock: true },
  });

  const mutation = usePostMutation({ service: "stock" }, {}, [{ service: "stock", method: "list" }]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: {
        storeId: store.id,
        productId: values.productId,
        quantity: toNumber(values.quantity),
        minQuantity: toNumber(values.minQuantity),
        ...(values.note.trim() ? { note: values.note.trim() } : {}),
      },
      mutation,
      notifOnSuccess: () => ({ title: "Berhasil", message: "Stok berhasil ditambahkan" }),
      notifOnError: { title: "Gagal menambahkan stok" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <Select
          label="Produk"
          description="Hanya barang dengan opsi lacak stok aktif."
          placeholder="Pilih produk"
          data={(productQuery.data?.data ?? []).map((p) => ({
            value: p.id,
            label: `${p.name} (${p.sku})`,
          }))}
          searchable
          nothingFoundMessage="Tidak ada barang yang dilacak stoknya"
          withAsterisk
          key={form.key("productId")}
          {...form.getInputProps("productId")}
        />
        <Group grow>
          <NumberInput
            label="Stok awal"
            min={0}
            allowDecimal={false}
            thousandSeparator="."
            decimalSeparator=","
            key={form.key("quantity")}
            {...form.getInputProps("quantity")}
          />
          <NumberInput
            label="Batas minimum"
            min={0}
            allowDecimal={false}
            thousandSeparator="."
            decimalSeparator=","
            key={form.key("minQuantity")}
            {...form.getInputProps("minQuantity")}
          />
        </Group>
        <TextInput label="Catatan" key={form.key("note")} {...form.getInputProps("note")} />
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
