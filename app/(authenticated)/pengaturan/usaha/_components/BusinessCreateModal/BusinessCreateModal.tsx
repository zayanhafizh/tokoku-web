"use client";

import { Button, Group, Select, Stack, Switch, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { usePostMutation } from "../../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import { BusinessType } from "../../../../../_types/tokoku/enum.type";
import { BUSINESS_TYPE_LABEL, toSelectData } from "../../../../../_constants/enum-label.constant";

type FormValues = {
  name: string;
  businessType: BusinessType;
  enableStock: boolean;
  enableBooking: boolean;
};

export default function BusinessCreateModal() {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { name: "", businessType: "RETAIL", enableStock: true, enableBooking: false },
    validate: {
      name: (v) => (v.trim().length < 1 ? "Nama tidak boleh kosong" : null),
    },
  });

  const mutation = usePostMutation({ service: "business" }, {}, [
    { service: "business", method: "list" },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: { ...values, name: values.name.trim() },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `Usaha ${values.name} berhasil dibuat`,
      }),
      notifOnError: { title: "Gagal membuat usaha" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="Nama usaha"
          placeholder="Contoh: Kopi Senja"
          withAsterisk
          key={form.key("name")}
          {...form.getInputProps("name")}
        />
        <Select
          label="Jenis usaha"
          data={toSelectData(BUSINESS_TYPE_LABEL)}
          allowDeselect={false}
          withAsterisk
          key={form.key("businessType")}
          {...form.getInputProps("businessType")}
        />
        <Switch
          label="Aktifkan manajemen stok"
          description="Lacak jumlah barang per cabang dan kurangi otomatis saat terjual."
          key={form.key("enableStock")}
          {...form.getInputProps("enableStock", { type: "checkbox" })}
        />
        <Switch
          label="Aktifkan booking"
          description="Untuk usaha jasa atau penyewaan yang memakai jadwal."
          key={form.key("enableBooking")}
          {...form.getInputProps("enableBooking", { type: "checkbox" })}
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
