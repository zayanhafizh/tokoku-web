"use client";

import { Button, Group, Stack, Switch, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { usePatchMutation } from "../../../../../_hooks/query/use-patch-mutation";
import { useSuperAdminRole } from "../../../../../_hooks/use-super-admin-role";
import { runMutation } from "../../../../../_libs/mutation";
import { ManagedUser } from "../../../../../_types/tokoku/user.type";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  isActive: boolean;
  isSuperAdmin: boolean;
};

type Props = {
  item: ManagedUser;
  isCurrentUser: boolean;
};

export default function UserEditModal({ item, isCurrentUser }: Props) {
  const { superAdminRole } = useSuperAdminRole();
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: {
      name: item.name,
      email: item.email,
      phone: item.phone ?? "",
      isActive: item.isActive,
      isSuperAdmin: item.systemRole?.type === "SUPER_ADMIN",
    },
    validate: {
      name: (v) => (v.trim().length < 1 ? "Nama tidak boleh kosong" : null),
      email: (v) => (/^\S+@\S+\.\S+$/.test(v.trim()) ? null : "Email tidak valid"),
    },
  });

  const mutation = usePatchMutation(item.id, { service: "user" }, {}, [
    { service: "user", method: "list" },
    { service: "user", method: "custom", path: "me" },
  ]);

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: {
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        ...(isCurrentUser
          ? {}
          : { isActive: values.isActive, systemRoleId: values.isSuperAdmin ? superAdminRole?.id : null }),
      },
      mutation,
      notifOnSuccess: () => ({ title: "Berhasil", message: `User ${values.name} berhasil diperbarui` }),
      notifOnError: { title: "Gagal memperbarui user" },
    });

    if (success) modals.closeAll();
  };

  const selfLockedDescription = isCurrentUser ? "Tidak bisa diubah untuk akun Anda sendiri." : undefined;

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput label="Nama" withAsterisk key={form.key("name")} {...form.getInputProps("name")} />
        <TextInput label="Email" withAsterisk key={form.key("email")} {...form.getInputProps("email")} />
        <TextInput label="No. HP" placeholder="08xxxxxxxxxx" key={form.key("phone")} {...form.getInputProps("phone")} />
        <Switch
          label="Akun aktif"
          description={selfLockedDescription ?? "User nonaktif tidak bisa login."}
          disabled={isCurrentUser}
          key={form.key("isActive")}
          {...form.getInputProps("isActive", { type: "checkbox" })}
        />
        <Switch
          label="Superadmin"
          description={selfLockedDescription ?? "Bisa mengelola semua user di sistem."}
          disabled={isCurrentUser || !superAdminRole}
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
