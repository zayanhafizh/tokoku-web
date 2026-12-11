"use client";

import { Button, Group, PasswordInput, Stack } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useCustomMutation } from "../../../../_hooks/query/use-custom-mutation";
import { runMutation } from "../../../../_libs/mutation";

type FormValues = {
  currentPassword: string;
  newPassword: string;
  newPasswordConfirmation: string;
};

export default function ChangePasswordForm() {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { currentPassword: "", newPassword: "", newPasswordConfirmation: "" },
    validate: {
      currentPassword: (v) => (v ? null : "Password lama wajib diisi"),
      newPassword: (v) => (v.length >= 8 ? null : "Password baru minimal 8 karakter"),
      newPasswordConfirmation: (v, values) =>
        v === values.newPassword ? null : "Konfirmasi password tidak sama",
    },
  });

  const mutation = useCustomMutation("PATCH", "me/password", { service: "user" });

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: { currentPassword: values.currentPassword, newPassword: values.newPassword },
      mutation,
      notifOnSuccess: () => ({ title: "Berhasil", message: "Password berhasil diganti" }),
      notifOnError: { title: "Gagal mengganti password" },
    });

    if (success) form.reset();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <PasswordInput
          label="Password lama"
          autoComplete="current-password"
          withAsterisk
          key={form.key("currentPassword")}
          {...form.getInputProps("currentPassword")}
        />
        <PasswordInput
          label="Password baru"
          autoComplete="new-password"
          withAsterisk
          key={form.key("newPassword")}
          {...form.getInputProps("newPassword")}
        />
        <PasswordInput
          label="Konfirmasi password baru"
          autoComplete="new-password"
          withAsterisk
          key={form.key("newPasswordConfirmation")}
          {...form.getInputProps("newPasswordConfirmation")}
        />
        <Group justify="flex-end">
          <Button type="submit" loading={mutation.isPending}>
            Ganti password
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
