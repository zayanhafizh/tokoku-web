"use client";

import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { usePostMutation } from "../../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../../_libs/mutation";

type FormValues = {
  email: string;
  displayName: string;
};

type Props = {
  storeId: string;
};

export default function ServiceProviderCreateModal({ storeId }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { email: "", displayName: "" },
    validate: {
      email: (v) => (/^\S+@\S+$/.test(v.trim()) ? null : "Email tidak valid"),
      displayName: (v) => (v.trim().length < 1 ? "Nama tampilan tidak boleh kosong" : null),
    },
  });

  const mutation = usePostMutation({ service: "service-provider" }, {}, [
    { service: "service-provider", method: "list" },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: { storeId, email: values.email.trim(), displayName: values.displayName.trim() },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `${values.displayName} ditambahkan sebagai penyedia jasa`,
      }),
      notifOnError: { title: "Gagal menambahkan penyedia jasa" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="Email akun"
          description="Pengguna harus sudah punya akun Tokoku."
          placeholder="stylist@email.com"
          withAsterisk
          key={form.key("email")}
          {...form.getInputProps("email")}
        />
        <TextInput
          label="Nama tampilan"
          placeholder="Contoh: Mbak Rina"
          withAsterisk
          key={form.key("displayName")}
          {...form.getInputProps("displayName")}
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
