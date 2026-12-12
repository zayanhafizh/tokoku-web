"use client";

import { Button, Group, NumberInput, Stack, Text, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { useState } from "react";
import ToggleButtonGroup from "@/app/_components/ToggleButtonGroup/ToggleButtonGroup";
import { useCustomMutation } from "../../../../_hooks/query/use-custom-mutation";
import { runMutation } from "../../../../_libs/mutation";
import { Stock } from "../../../../_types/tokoku/stock.type";
import { formatNumber, toNumber } from "../../../../_helpers/number.helper";

type AdjustType = "IN" | "OUT" | "ADJUSTMENT";

type FormValues = {
  type: AdjustType;
  quantity: number | string;
  note: string;
};

type Props = {
  item: Stock;
};

const QUANTITY_LABEL: Record<AdjustType, string> = {
  IN: "Jumlah masuk",
  OUT: "Jumlah keluar",
  ADJUSTMENT: "Jumlah stok sebenarnya (hasil stock opname)",
};

export default function StockAdjustModal({ item }: Props) {
  const current = toNumber(item.quantity);
  const [values, setValues] = useState<FormValues>({ type: "IN", quantity: "", note: "" });

  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: values,
    onValuesChange: setValues,
    validate: {
      quantity: (v, all) => {
        if (v === "") return "Jumlah wajib diisi";
        if (all.type !== "ADJUSTMENT" && toNumber(v) <= 0) return "Jumlah harus lebih dari 0";
        if (all.type === "OUT" && toNumber(v) > current) return "Melebihi stok yang tersedia";
        return null;
      },
    },
  });

  const mutation = useCustomMutation("POST", `${item.id}/adjustment`, { service: "stock" }, {}, [
    { service: "stock", method: "list" },
    { method: "key", key: ["stock", "customQuery"] },
    { service: "stock-movement", method: "list" },
  ]);

  const quantity = toNumber(values.quantity);
  const after =
    values.type === "IN" ? current + quantity : values.type === "OUT" ? current - quantity : quantity;

  const handleSubmit = async (formValues: FormValues) => {
    const success = await runMutation({
      data: {
        type: formValues.type,
        quantity: toNumber(formValues.quantity),
        ...(formValues.note.trim() ? { note: formValues.note.trim() } : {}),
      },
      mutation,
      notifOnSuccess: () => ({ title: "Berhasil", message: "Stok berhasil disesuaikan" }),
      notifOnError: { title: "Gagal menyesuaikan stok" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <ToggleButtonGroup
          fullWidth
          data={[
            { value: "IN", label: "Masuk" },
            { value: "OUT", label: "Keluar" },
            { value: "ADJUSTMENT", label: "Stock opname" },
          ]}
          value={values.type}
          onChange={(type) => form.setFieldValue("type", type)}
        />
        <NumberInput
          label={QUANTITY_LABEL[values.type]}
          min={0}
          allowDecimal={false}
          thousandSeparator="."
          decimalSeparator=","
          withAsterisk
          key={form.key("quantity")}
          {...form.getInputProps("quantity")}
        />
        <TextInput
          label="Catatan"
          placeholder="Contoh: barang datang dari supplier"
          key={form.key("note")}
          {...form.getInputProps("note")}
        />
        <Text size="sm" c="dimmed">
          Stok sekarang {formatNumber(current)}, setelah disimpan menjadi{" "}
          <b>{formatNumber(after)}</b>.
        </Text>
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
