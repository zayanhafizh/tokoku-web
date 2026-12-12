"use client";

import { Button, Group, PasswordInput, Stack, Switch, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { usePostMutation } from "../../../../../_hooks/query/use-post-mutation";
import { useSuperAdminRole } from "../../../../../_hooks/use-super-admin-role";
import { runMutation } from "../../../../../_libs/mutation";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  password: string;
  isActive: boolean;
  isSuperAdmin: boolean;
};

export default function UserCreateModal() {
  const { superAdminRole, isLoading: isSuperAdminRoleLoading } = useSuperAdminRole();
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      isActive: true,
      isSuperAdmin: false,
    },
    validate: {
      name: (v) => (v.trim().length < 1 ? "Nama tidak boleh kosong" : null),
      email: (v) => (/^\S+@\S+\.\S+$/.test(v.trim()) ? null : "Email tidak valid"),
      password: (v) => (v.length < 8 ? "Password minimal 8 karakter" : null),
    },
  });

  const mutation = usePostMutation({ service: "user" }, {}, [{ service: "user", method: "list" }]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: {
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        isActive: values.isActive,
        systemRoleId: values.isSuperAdmin ? superAdminRole?.id : null,
        ...(values.phone.trim() ? { phone: values.phone.trim() } : {}),
      },
      mutation,
      notifOnSuccess: () => ({ title: "Berhasil", message: `User ${values.name} berhasil ditambahkan` }),
      notifOnError: { title: "Gagal menambahkan user" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput label="Nama" placeholder="Nama lengkap" withAsterisk key={form.key("name")} {...form.getInputProps("name")} />
        <TextInput
          label="Email"
          placeholder="nama@email.com"
          withAsterisk
          key={form.key("email")}
          {...form.getInputProps("email")}
        />
        <TextInput label="No. HP" placeholder="08xxxxxxxxxx" key={form.key("phone")} {...form.getInputProps("phone")} />
        <PasswordInput
          label="Password"
          description="Minimal 8 karakter. Sampaikan ke pemilik akun agar segera diganti."
          withAsterisk
          key={form.key("password")}
          {...form.getInputProps("password")}
        />
        <Switch label="Akun aktif" key={form.key("isActive")} {...form.getInputProps("isActive", { type: "checkbox" })} />
        <Switch
          label="Superadmin"
          description={
            superAdminRole || isSuperAdminRoleLoading
              ? "Bisa mengelola semua user di sistem."
              : "Peran Super Admin belum ada di database."
          }
          disabled={!superAdminRole}
          key={form.key("isSuperAdmin")}
          {...form.getInputProps("isSuperAdmin", { type: "checkbox" })}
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
