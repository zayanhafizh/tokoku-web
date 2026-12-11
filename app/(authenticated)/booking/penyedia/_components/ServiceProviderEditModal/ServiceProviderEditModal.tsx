"use client";

import { Button, Group, Stack, Switch, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { usePatchMutation } from "../../../../../_hooks/query/use-patch-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import { ServiceProvider } from "../../../../../_types/tokoku/service-provider.type";

type FormValues = {
  displayName: string;
  isActive: boolean;
};

type Props = {
  item: ServiceProvider;
};

export default function ServiceProviderEditModal({ item }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { displayName: item.displayName, isActive: item.isActive },
    validate: {
      displayName: (v) => (v.trim().length < 1 ? "Nama tampilan tidak boleh kosong" : null),
    },
  });

  const mutation = usePatchMutation(item.id, { service: "service-provider" }, {}, [
    { service: "service-provider", method: "list" },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: { displayName: values.displayName.trim(), isActive: values.isActive },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `${values.displayName} berhasil diperbarui`,
      }),
      notifOnError: { title: "Gagal memperbarui penyedia jasa" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput label="Akun" value={`${item.user.name} (${item.user.email})`} disabled />
        <TextInput
          label="Nama tampilan"
          withAsterisk
          key={form.key("displayName")}
          {...form.getInputProps("displayName")}
        />
        <Switch
          label="Aktif menerima booking"
          key={form.key("isActive")}
          {...form.getInputProps("isActive", { type: "checkbox" })}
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
