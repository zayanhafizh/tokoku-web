"use client";

import { Button, Group, Select, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import { usePatchMutation } from "../../../../../_hooks/query/use-patch-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import { StoreMember } from "../../../../../_types/tokoku/store-member.type";

type FormValues = {
  roleId: string | null;
};

type Props = {
  item: StoreMember;
  businessId: string;
};

export default function StoreMemberEditModal({ item, businessId }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { roleId: item.roleId },
    validate: {
      roleId: (v) => (v ? null : "Peran wajib dipilih"),
    },
  });

  const roleQuery = useListQuery({
    service: "role",
    filter: { page: 1, perPage: 100, businessId, type: "CUSTOM" },
  });

  const mutation = usePatchMutation(item.id, { service: "store-member" }, {}, [
    { service: "store-member", method: "list" },
    { service: "role", method: "list" },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: { roleId: values.roleId },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `Peran ${item.user.name} berhasil diperbarui`,
      }),
      notifOnError: { title: "Gagal memperbarui peran anggota" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput label="Anggota" value={`${item.user.name} (${item.user.email})`} disabled />
        <Select
          label="Peran"
          data={(roleQuery.data?.data ?? []).map((r) => ({ value: r.id, label: r.name }))}
          allowDeselect={false}
          withAsterisk
          key={form.key("roleId")}
          {...form.getInputProps("roleId")}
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
