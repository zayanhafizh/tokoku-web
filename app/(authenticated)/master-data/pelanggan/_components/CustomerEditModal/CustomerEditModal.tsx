"use client";

import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { usePatchMutation } from "../../../../../_hooks/query/use-patch-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import { Customer } from "../../../../../_types/tokoku/customer.type";

type FormValues = {
  name: string;
  phone: string;
  email: string;
};

type Props = {
  item: Customer;
};

export default function CustomerEditModal({ item }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: {
      name: item.name,
      phone: item.phone ?? "",
      email: item.email ?? "",
    },
    validate: {
      name: (v) => (v.trim().length < 1 ? "Nama tidak boleh kosong" : null),
    },
  });

  const mutation = usePatchMutation(item.id, { service: "customer" }, {}, [
    { service: "customer", method: "list" },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: {
        name: values.name.trim(),
        phone: values.phone.trim(),
        email: values.email.trim() || undefined,
      },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `Pelanggan ${values.name} berhasil diperbarui`,
      }),
      notifOnError: { title: "Gagal memperbarui pelanggan" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="Nama"
          placeholder="Nama pelanggan"
          withAsterisk
          key={form.key("name")}
          {...form.getInputProps("name")}
        />
        <TextInput
          label="No. HP"
          placeholder="08xxxxxxxxxx"
          key={form.key("phone")}
          {...form.getInputProps("phone")}
        />
        <TextInput
          label="Email"
          placeholder="nama@email.com"
          key={form.key("email")}
          {...form.getInputProps("email")}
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
