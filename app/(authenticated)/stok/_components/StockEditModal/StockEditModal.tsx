"use client";

import { Button, Group, NumberInput, Stack } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { usePatchMutation } from "../../../../_hooks/query/use-patch-mutation";
import { runMutation } from "../../../../_libs/mutation";
import { Stock } from "../../../../_types/tokoku/stock.type";
import { toNumber } from "../../../../_helpers/number.helper";

type FormValues = {
  minQuantity: number | string;
};

type Props = {
  item: Stock;
};

export default function StockEditModal({ item }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { minQuantity: toNumber(item.minQuantity) },
  });

  const mutation = usePatchMutation(item.id, { service: "stock" }, {}, [
    { service: "stock", method: "list" },
    { method: "key", key: ["stock", "customQuery"] },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: { minQuantity: toNumber(values.minQuantity) },
      mutation,
      notifOnSuccess: () => ({ title: "Berhasil", message: "Batas minimum diperbarui" }),
      notifOnError: { title: "Gagal memperbarui batas minimum" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <NumberInput
          label="Batas minimum"
          description="Stok di bawah atau sama dengan angka ini ditandai menipis."
          min={0}
          allowDecimal={false}
          key={form.key("minQuantity")}
          {...form.getInputProps("minQuantity")}
        />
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
