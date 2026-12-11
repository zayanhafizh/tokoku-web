"use client";

import { Alert, Button, Group, Select, Stack, Switch, Text, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { useState } from "react";
import { usePostMutation } from "../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../_libs/mutation";
import RupiahInput from "@/app/_components/RupiahInput/RupiahInput";
import { PaymentMethod } from "../../../../_types/tokoku/enum.type";
import { SaleDetail } from "../../../../_types/tokoku/sale.type";
import { StandardResponse } from "../../../../_types/response.type";
import { PAYMENT_METHOD_LABEL, toSelectData } from "../../../../_constants/enum-label.constant";
import { formatRupiah, toNumber } from "../../../../_helpers/number.helper";
import { CartItem } from "../../pos.type";

const CASH_ROUNDING_STEPS = [1000, 2000, 5000, 10000, 20000];
const LARGE_BANKNOTES = [50000, 100000];

function cashSuggestions(amount: number) {
  if (amount <= 0) return [];

  const roundUp = (step: number) => Math.ceil(amount / step) * step;
  const nearest = CASH_ROUNDING_STEPS.map(roundUp).filter((value) => value > amount);
  const largeNotes = LARGE_BANKNOTES.map((note) => (note > amount ? note : roundUp(note)));

  return [...new Set([...nearest.slice(0, 4), ...largeNotes])]
    .filter((value) => value > amount)
    .sort((a, b) => a - b);
}

type QuickAmountOption = { label: string; value: number };

type QuickAmountButtonsProps = {
  options: QuickAmountOption[];
  current: number;
  onPick: (value: number) => void;
};

function QuickAmountButtons({ options, current, onPick }: QuickAmountButtonsProps) {
  return (
    <Group gap={6} mt={-8}>
      {options.map((option) => (
        <Button
          key={option.label}
          size="compact-sm"
          radius="xl"
          variant={option.value === current ? "filled" : "light"}
          onClick={() => onPick(option.value)}
        >
          {option.label}
        </Button>
      ))}
    </Group>
  );
}

type FormValues = {
  payLater: boolean;
  method: PaymentMethod;
  amount: number | string;
  amountReceived: number | string;
  reference: string;
};

type Props = {
  storeId: string;
  customerId: string | null;
  cart: CartItem[];
  discount: number;
  tax: number;
  total: number;
  onSuccess: () => void;
};

export default function PosCheckoutModal({
  storeId,
  customerId,
  cart,
  discount,
  tax,
  total,
  onSuccess,
}: Props) {
  const [values, setValues] = useState<FormValues>({
    payLater: false,
    method: "CASH",
    amount: total,
    amountReceived: total,
    reference: "",
  });

  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: values,
    onValuesChange: setValues,
    validate: {
      amount: (v, all) =>
        all.payLater || (toNumber(v) > 0 && toNumber(v) <= total)
          ? null
          : "Jumlah bayar harus lebih dari 0 dan tidak melebihi total",
      amountReceived: (v, all) =>
        all.payLater || all.method !== "CASH" || toNumber(v) >= toNumber(all.amount)
          ? null
          : "Uang diterima kurang dari jumlah bayar",
    },
  });

  const mutation = usePostMutation({ service: "sale" }, {}, [
    { service: "sale", method: "list" },
    { service: "stock", method: "list" },
  ]);

  const amount = toNumber(values.amount);
  const amountReceived = toNumber(values.amountReceived);

  const amountOptions: QuickAmountOption[] = [
    { label: "Lunas", value: total },
    ...(total >= 2000 ? [{ label: "DP 50%", value: Math.ceil(total / 2 / 100) * 100 }] : []),
  ];

  const receivedOptions: QuickAmountOption[] = [
    { label: "Uang pas", value: amount },
    ...cashSuggestions(amount).map((value) => ({ label: formatRupiah(value), value })),
  ];

  const pickAmount = (value: number) => {
    form.setFieldValue("amount", value);
    if (amountReceived < value) form.setFieldValue("amountReceived", value);
  };

  const change =
    values.method === "CASH" ? toNumber(values.amountReceived) - toNumber(values.amount) : 0;

  const handleSubmit = async (formValues: FormValues) => {
    const payment = {
      method: formValues.method,
      amount: toNumber(formValues.amount),
      ...(formValues.method === "CASH"
        ? { amountReceived: toNumber(formValues.amountReceived) }
        : {}),
      ...(formValues.reference.trim() ? { reference: formValues.reference.trim() } : {}),
    };

    const success = await runMutation({
      data: {
        storeId,
        ...(customerId ? { customerId } : {}),
        items: cart.map((item) => ({
          productId: item.product.id,
          qty: item.qty,
          ...(item.discount ? { discount: item.discount } : {}),
        })),
        discount,
        tax,
        payments: formValues.payLater ? [] : [payment],
      },
      mutation,
      notifOnSuccess: (response) => {
        const sale = (response as unknown as StandardResponse<SaleDetail>).data;

        return {
          title: "Transaksi tersimpan",
          message: `${sale.invoiceNo} • ${formatRupiah(sale.total)}`,
        };
      },
      notifOnError: { title: "Transaksi gagal" },
    });

    if (success) {
      onSuccess();
      modals.closeAll();
    }
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <Group justify="space-between">
          <Text c="dimmed">Total tagihan</Text>
          <Text fw={700} size="xl">
            {formatRupiah(total)}
          </Text>
        </Group>

        <Switch
          label="Bayar nanti"
          description="Transaksi disimpan dengan status belum lunas."
          key={form.key("payLater")}
          {...form.getInputProps("payLater", { type: "checkbox" })}
        />

        {!values.payLater && (
          <>
            <Select
              label="Metode pembayaran"
              data={toSelectData(PAYMENT_METHOD_LABEL)}
              allowDeselect={false}
              key={form.key("method")}
              {...form.getInputProps("method")}
            />
            <RupiahInput
              label="Jumlah dibayar"
              description="Isi kurang dari total untuk pembayaran sebagian (DP)."
              key={form.key("amount")}
              {...form.getInputProps("amount")}
            />
            <QuickAmountButtons options={amountOptions} current={amount} onPick={pickAmount} />
            {values.method === "CASH" ? (
              <>
                <RupiahInput
                  label="Uang diterima"
                  key={form.key("amountReceived")}
                  {...form.getInputProps("amountReceived")}
                />
                <QuickAmountButtons
                  options={receivedOptions}
                  current={amountReceived}
                  onPick={(value) => form.setFieldValue("amountReceived", value)}
                />
              </>
            ) : (
              <TextInput
                label="Referensi"
                placeholder="No. transaksi, kode QRIS, dsb."
                key={form.key("reference")}
                {...form.getInputProps("reference")}
              />
            )}
            {values.method === "CASH" && change > 0 && (
              <Alert color="teal" variant="light">
                Kembalian: <b>{formatRupiah(change)}</b>
              </Alert>
            )}
          </>
        )}

        <Group justify="flex-end">
          <Button variant="default" onClick={() => modals.closeAll()}>
            Batal
          </Button>
          <Button type="submit" loading={mutation.isPending}>
            Simpan transaksi
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
