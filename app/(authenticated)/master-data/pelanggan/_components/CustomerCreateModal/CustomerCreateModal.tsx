"use client";

import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { usePostMutation } from "../../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../../_libs/mutation";

type FormValues = {
  name: string;
  phone: string;
  email: string;
};

type Props = {
  businessId: string;
};

export default function CustomerCreateModal({ businessId }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { name: "", phone: "", email: "" },
    validate: {
      name: (v) => (v.trim().length < 1 ? "Nama tidak boleh kosong" : null),
    },
  });

  const mutation = usePostMutation({ service: "customer" }, {}, [{ service: "customer", method: "list" }]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: {
        businessId,
        name: values.name.trim(),
        ...(values.phone.trim() ? { phone: values.phone.trim() } : {}),
        ...(values.email.trim() ? { email: values.email.trim() } : {}),
      },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `Pelanggan ${values.name} berhasil ditambahkan`,
      }),
      notifOnError: { title: "Gagal menambahkan pelanggan" },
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
