"use client";

import { Button, Group, Stack, Switch, Textarea, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { usePatchMutation } from "../../../../../_hooks/query/use-patch-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import { Store } from "../../../../../_types/tokoku/store.type";

type FormValues = {
  name: string;
  address: string;
  phone: string;
  isActive: boolean;
};

type Props = {
  item: Store;
};

export default function StoreEditModal({ item }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: {
      name: item.name,
      address: item.address ?? "",
      phone: item.phone ?? "",
      isActive: item.isActive,
    },
    validate: {
      name: (v) => (v.trim().length < 1 ? "Nama tidak boleh kosong" : null),
    },
  });

  const mutation = usePatchMutation(item.id, { service: "store" }, {}, [
    { service: "store", method: "list" },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: {
        name: values.name.trim(),
        address: values.address.trim(),
        phone: values.phone.trim(),
        isActive: values.isActive,
      },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `Cabang ${values.name} berhasil diperbarui`,
      }),
      notifOnError: { title: "Gagal memperbarui cabang" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="Nama cabang"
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
        <Switch
          label="Cabang aktif"
          description="Cabang nonaktif tidak bisa dipakai untuk transaksi baru."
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
