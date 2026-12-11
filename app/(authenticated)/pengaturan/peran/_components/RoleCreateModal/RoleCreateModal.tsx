"use client";

import { Button, Group, Select, Stack, Text, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { useState } from "react";
import { usePostMutation } from "../../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import PermissionMatrix, { fromPermissionKey } from "../PermissionMatrix/PermissionMatrix";

type FormValues = {
  businessId: string | null;
  name: string;
};

type Props = {
  businessId?: string;
  businessOptions?: { value: string; label: string }[];
};

export default function RoleCreateModal({ businessId, businessOptions }: Props) {
  const [permissions, setPermissions] = useState<Set<string>>(new Set());

  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { businessId: businessId ?? null, name: "" },
    validate: {
      businessId: (v) => (v ? null : "Usaha wajib dipilih"),
      name: (v) => (v.trim().length < 1 ? "Nama tidak boleh kosong" : null),
    },
  });

  const mutation = usePostMutation({ service: "role" }, {}, [{ service: "role", method: "list" }]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: {
        businessId: values.businessId,
        name: values.name.trim(),
        permissions: [...permissions].map(fromPermissionKey),
      },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `Peran ${values.name} berhasil ditambahkan`,
      }),
      notifOnError: { title: "Gagal menambahkan peran" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        {businessOptions && (
          <Select
            label="Usaha"
            placeholder="Pilih usaha"
            data={businessOptions}
            searchable
            withAsterisk
            key={form.key("businessId")}
            {...form.getInputProps("businessId")}
          />
        )}
        <TextInput
          label="Nama peran"
          placeholder="Contoh: Kasir"
          withAsterisk
          key={form.key("name")}
          {...form.getInputProps("name")}
        />
        <Text size="sm" c="dimmed">
          Izin berlaku di cabang tempat anggota ditugaskan.
        </Text>
        <PermissionMatrix value={permissions} onChange={setPermissions} />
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
