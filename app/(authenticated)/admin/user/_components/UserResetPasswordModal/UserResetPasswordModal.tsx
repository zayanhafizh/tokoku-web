"use client";

import { Button, Group, PasswordInput, Stack, Text } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { useCustomMutation } from "../../../../../_hooks/query/use-custom-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import { ManagedUser } from "../../../../../_types/tokoku/user.type";

type FormValues = {
  newPassword: string;
  confirmPassword: string;
};

type Props = {
  item: ManagedUser;
};

export default function UserResetPasswordModal({ item }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { newPassword: "", confirmPassword: "" },
    validate: {
      newPassword: (v) => (v.length < 8 ? "Password minimal 8 karakter" : null),
      confirmPassword: (v, values) => (v !== values.newPassword ? "Konfirmasi password tidak sama" : null),
    },
  });

  const mutation = useCustomMutation("PATCH", `${item.id}/password`, { service: "user" });

  const handleSubmit = async (values: FormValues) => {
    const success = await runMutation({
      data: { newPassword: values.newPassword },
      mutation,
      notifOnSuccess: () => ({ title: "Berhasil", message: `Password ${item.name} berhasil direset` }),
      notifOnError: { title: "Gagal mereset password" },
    });

    if (success) modals.closeAll();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <Text size="sm" c="dimmed">
          Atur password baru untuk {item.name} ({item.email}).
        </Text>
        <PasswordInput
          label="Password baru"
          withAsterisk
          key={form.key("newPassword")}
          {...form.getInputProps("newPassword")}
        />
        <PasswordInput
          label="Ulangi password baru"
          withAsterisk
          key={form.key("confirmPassword")}
          {...form.getInputProps("confirmPassword")}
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
