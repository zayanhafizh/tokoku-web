"use client";

import { Button, Group, Select, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useState } from "react";
import { usePostMutation } from "../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../_libs/mutation";
import RupiahInput from "@/app/_components/RupiahInput/RupiahInput";
import { PaymentMethod } from "../../../../_types/tokoku/enum.type";
import { PAYMENT_METHOD_LABEL, toSelectData } from "../../../../_constants/enum-label.constant";
import { toNumber } from "../../../../_helpers/number.helper";

type FormValues = {
  method: PaymentMethod;
  amount: number | string;
  amountReceived: number | string;
  reference: string;
};

type Props = {
  saleId: string;
  remaining: number;
};

export default function SalePaymentForm({ saleId, remaining }: Props) {
  const [method, setMethod] = useState<PaymentMethod>("CASH");

  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { method: "CASH", amount: remaining, amountReceived: remaining, reference: "" },
    onValuesChange: (values) => setMethod(values.method),
    validate: {
      amount: (v) =>
        toNumber(v) > 0 && toNumber(v) <= remaining
          ? null
          : "Jumlah harus lebih dari 0 dan tidak melebihi sisa tagihan",
      amountReceived: (v, all) =>
        all.method !== "CASH" || toNumber(v) >= toNumber(all.amount)
          ? null
          : "Uang diterima kurang dari jumlah bayar",
    },
  });

  const mutation = usePostMutation({ service: "payment" }, {}, [
    { service: "sale", method: "list" },
    { service: "sale", method: "detail", id: saleId },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: {
        saleId,
        method: values.method,
        amount: toNumber(values.amount),
        ...(values.method === "CASH" ? { amountReceived: toNumber(values.amountReceived) } : {}),
        ...(values.reference.trim() ? { reference: values.reference.trim() } : {}),
      },
      mutation,
      notifOnSuccess: () => ({ title: "Berhasil", message: "Pembayaran berhasil dicatat" }),
      notifOnError: { title: "Gagal mencatat pembayaran" },
    });

    if (success) form.reset();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="xs">
        <Group grow align="flex-start">
          <Select
            label="Metode"
            data={toSelectData(PAYMENT_METHOD_LABEL)}
            allowDeselect={false}
            key={form.key("method")}
            {...form.getInputProps("method")}
          />
          <RupiahInput label="Jumlah" key={form.key("amount")} {...form.getInputProps("amount")} />
        </Group>
        {method === "CASH" ? (
          <RupiahInput
            label="Uang diterima"
            key={form.key("amountReceived")}
            {...form.getInputProps("amountReceived")}
          />
        ) : (
          <TextInput
            label="Referensi"
            key={form.key("reference")}
            {...form.getInputProps("reference")}
          />
        )}
        <Group justify="flex-end">
          <Button type="submit" loading={mutation.isPending}>
            Catat pembayaran
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
