"use client";

import { Button, Group, Select, SimpleGrid, Stack, Textarea } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import dayjs from "dayjs";
import { usePatchMutation } from "../../../../_hooks/query/use-patch-mutation";
import { runMutation } from "../../../../_libs/mutation";
import RupiahInput from "@/app/_components/RupiahInput/RupiahInput";
import { Booking } from "../../../../_types/tokoku/booking.type";
import { DepositStatus } from "../../../../_types/tokoku/enum.type";
import { DEPOSIT_STATUS_LABEL, toSelectData } from "../../../../_constants/enum-label.constant";
import { toNumber } from "../../../../_helpers/number.helper";

type FormValues = {
  startAt: string | null;
  endAt: string | null;
  depositAmount: number | string;
  depositStatus: DepositStatus;
  notes: string;
};

type Props = {
  item: Booking;
};

const PICKER_FORMAT = "YYYY-MM-DD HH:mm:ss";

export default function BookingEditModal({ item }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: {
      startAt: dayjs(item.startAt).format(PICKER_FORMAT),
      endAt: dayjs(item.endAt).format(PICKER_FORMAT),
      depositAmount: toNumber(item.depositAmount),
      depositStatus: item.depositStatus,
      notes: item.notes ?? "",
    },
    validate: {
      startAt: (v) => (v ? null : "Waktu mulai wajib diisi"),
      endAt: (v, values) =>
        !v || !dayjs(v).isAfter(dayjs(values.startAt))
          ? "Waktu selesai harus setelah waktu mulai"
          : null,
    },
  });

  const mutation = usePatchMutation(item.id, { service: "booking" }, {}, [
    { service: "booking", method: "list" },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: {
        startAt: dayjs(values.startAt).toISOString(),
        endAt: dayjs(values.endAt).toISOString(),
        depositAmount: toNumber(values.depositAmount),
        depositStatus: values.depositStatus,
        notes: values.notes.trim(),
      },
      mutation,
      notifOnSuccess: () => ({ title: "Berhasil", message: "Booking berhasil diperbarui" }),
      notifOnError: { title: "Gagal memperbarui booking" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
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
            valueFormat="D MMM YYYY HH:mm"
            withAsterisk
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
