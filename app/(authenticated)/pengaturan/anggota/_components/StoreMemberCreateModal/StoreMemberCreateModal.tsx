"use client";

import { Button, Group, Select, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import { usePostMutation } from "../../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import { Business } from "../../../../../_types/tokoku/business.type";
import { Store } from "../../../../../_types/tokoku/store.type";

type FormValues = {
  email: string;
  roleId: string | null;
  storeId: string | null;
};

type Props = {
  business: Business;
  stores: Store[];
  defaultStoreId: string;
};

export default function StoreMemberCreateModal({ business, stores, defaultStoreId }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { email: "", roleId: null, storeId: defaultStoreId },
    validate: {
      email: (v) => (/^\S+@\S+$/.test(v.trim()) ? null : "Email tidak valid"),
      roleId: (v) => (v ? null : "Peran wajib dipilih"),
      storeId: (v) => (v ? null : "Cabang wajib dipilih"),
    },
  });

  const roleQuery = useListQuery({
    service: "role",
    filter: { page: 1, perPage: 100, businessId: business.id, type: "CUSTOM" },
  });

  const mutation = usePostMutation({ service: "store-member" }, {}, [
    { service: "store-member", method: "list" },
    { service: "role", method: "list" },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: { email: values.email.trim(), roleId: values.roleId, storeId: values.storeId },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `${values.email} ditambahkan sebagai anggota cabang`,
      }),
      notifOnError: { title: "Gagal menambahkan anggota" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="Email"
          description="Pengguna harus sudah mendaftar akun Tokoku dengan email ini."
          placeholder="karyawan@email.com"
          withAsterisk
          key={form.key("email")}
          {...form.getInputProps("email")}
        />
        <Select
          label="Cabang"
          data={stores.map((s) => ({ value: s.id, label: s.name }))}
          withAsterisk
          key={form.key("storeId")}
          {...form.getInputProps("storeId")}
        />
        <Select
          label="Peran"
          placeholder="Pilih peran"
          data={(roleQuery.data?.data ?? []).map((r) => ({ value: r.id, label: r.name }))}
          nothingFoundMessage="Belum ada peran, buat di menu Peran & Izin"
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
