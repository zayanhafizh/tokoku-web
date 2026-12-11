"use client";

import { Button, Group, Stack, Textarea, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { usePostMutation } from "../../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../../_libs/mutation";

type FormValues = {
  name: string;
  address: string;
  phone: string;
};

type Props = {
  businessId: string;
};

export default function StoreCreateModal({ businessId }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { name: "", address: "", phone: "" },
    validate: {
      name: (v) => (v.trim().length < 1 ? "Nama tidak boleh kosong" : null),
    },
  });

  const mutation = usePostMutation({ service: "store" }, {}, [{ service: "store", method: "list" }]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: {
        businessId,
        name: values.name.trim(),
        ...(values.address.trim() ? { address: values.address.trim() } : {}),
        ...(values.phone.trim() ? { phone: values.phone.trim() } : {}),
      },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `Cabang ${values.name} berhasil ditambahkan`,
      }),
      notifOnError: { title: "Gagal menambahkan cabang" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="Nama cabang"
          placeholder="Contoh: Cabang Utama"
          withAsterisk
          key={form.key("name")}
          {...form.getInputProps("name")}
        />
        <Textarea
          label="Alamat"
          rows={2}
          key={form.key("address")}
          {...form.getInputProps("address")}
        />
        <TextInput
          label="No. telepon"
          key={form.key("phone")}
          {...form.getInputProps("phone")}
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
