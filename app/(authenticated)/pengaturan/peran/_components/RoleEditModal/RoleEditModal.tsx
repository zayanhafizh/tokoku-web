"use client";

import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { usePatchMutation } from "../../../../../_hooks/query/use-patch-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import { Role } from "../../../../../_types/tokoku/role.type";

type FormValues = {
  name: string;
};

type Props = {
  item: Role;
};

export default function RoleEditModal({ item }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { name: item.name },
    validate: {
      name: (v) => (v.trim().length < 1 ? "Nama tidak boleh kosong" : null),
    },
  });

  const mutation = usePatchMutation(item.id, { service: "role" }, {}, [
    { service: "role", method: "list" },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: { name: values.name.trim() },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `Peran ${values.name} berhasil diperbarui`,
      }),
      notifOnError: { title: "Gagal memperbarui peran" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="Nama peran"
          withAsterisk
          key={form.key("name")}
          {...form.getInputProps("name")}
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
