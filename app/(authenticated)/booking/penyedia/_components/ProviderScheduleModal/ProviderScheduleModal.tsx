"use client";

import { ActionIcon, Button, Group, Select, Stack, Table, Text } from "@mantine/core";
import { TimeInput } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { IconTrash } from "@tabler/icons-react";
import { useDeleteMutation } from "../../../../../_hooks/query/use-delete-mutation";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import { usePostMutation } from "../../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import { ProviderSchedule } from "../../../../../_types/tokoku/service-provider.type";
import { DAY_OF_WEEK_LABEL } from "../../../../../_constants/enum-label.constant";

type FormValues = {
  dayOfWeek: string;
  startTime: string;
  endTime: string;
};

type Props = {
  providerId: string;
};

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export default function ProviderScheduleModal({ providerId }: Props) {
  const listQuery = useListQuery({
    service: "provider-schedule",
    filter: { page: 1, perPage: 50, providerId, orderBy: [{ dayOfWeek: "asc" }] },
  });

  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { dayOfWeek: "1", startTime: "09:00", endTime: "17:00" },
    validate: {
      startTime: (v) => (TIME_PATTERN.test(v) ? null : "Format HH:mm"),
      endTime: (v, all) =>
        !TIME_PATTERN.test(v)
          ? "Format HH:mm"
          : v <= all.startTime
            ? "Jam selesai harus setelah jam mulai"
            : null,
    },
  });

  const mutation = usePostMutation({ service: "provider-schedule" }, {}, [
    { service: "provider-schedule", method: "list" },
    { service: "service-provider", method: "list" },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: {
        providerId,
        dayOfWeek: Number(values.dayOfWeek),
        startTime: values.startTime,
        endTime: values.endTime,
      },
      mutation,
      notifOnSuccess: () => ({ title: "Berhasil", message: "Jadwal berhasil ditambahkan" }),
      notifOnError: { title: "Gagal menambahkan jadwal" },
    });

    if (success) form.reset();
  };

  const schedules = listQuery.data?.data ?? [];

  return (
    <Stack>
      {listQuery.isLoading ? (
        <LoaderDots py="md" />
      ) : schedules.length === 0 ? (
        <Text size="sm" c="dimmed">
          Belum ada jadwal. Booking dengan penyedia ini akan ditolak sampai jadwal diatur.
        </Text>
      ) : (
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Hari</Table.Th>
              <Table.Th>Jam</Table.Th>
              <Table.Th w={40} />
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {schedules.map((schedule) => (
              <ScheduleRow key={schedule.id} schedule={schedule} />
            ))}
          </Table.Tbody>
        </Table>
      )}

      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Group align="flex-end" gap="xs">
          <Select
            label="Hari"
            data={DAY_OF_WEEK_LABEL.map((label, index) => ({ value: String(index), label }))}
            allowDeselect={false}
            w={130}
            key={form.key("dayOfWeek")}
            {...form.getInputProps("dayOfWeek")}
          />
          <TimeInput label="Mulai" key={form.key("startTime")} {...form.getInputProps("startTime")} />
          <TimeInput label="Selesai" key={form.key("endTime")} {...form.getInputProps("endTime")} />
          <Button type="submit" loading={mutation.isPending}>
            Tambah
          </Button>
        </Group>
      </form>

      <Group justify="flex-end">
        <Button variant="default" onClick={() => modals.closeAll()}>
          Tutup
        </Button>
      </Group>
    </Stack>
  );
}

function ScheduleRow({ schedule }: { schedule: ProviderSchedule }) {
  const deleteMutation = useDeleteMutation(schedule.id, { service: "provider-schedule" }, {}, [
    { service: "provider-schedule", method: "list" },
    { service: "service-provider", method: "list" },
  ]);

  return (
    <Table.Tr>
      <Table.Td>{DAY_OF_WEEK_LABEL[schedule.dayOfWeek]}</Table.Td>
      <Table.Td>
        {schedule.startTime} - {schedule.endTime}
      </Table.Td>
      <Table.Td>
        <ActionIcon
          variant="subtle"
          color="red"
          aria-label="Hapus jadwal"
          loading={deleteMutation.isPending}
          onClick={() =>
            runMutation({
              data: {},
              mutation: deleteMutation,
              notifOnSuccess: () => ({ title: "Berhasil", message: "Jadwal dihapus" }),
              notifOnError: { title: "Gagal menghapus jadwal" },
            })
          }
        >
          <IconTrash size={16} />
        </ActionIcon>
      </Table.Td>
    </Table.Tr>
  );
}
