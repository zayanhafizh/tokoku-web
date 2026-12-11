"use client";

import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useCustomMutation } from "../../../../_hooks/query/use-custom-mutation";
import { runMutation } from "../../../../_libs/mutation";
import { UserProfile } from "../../../../_types/tokoku/user.type";

type FormValues = {
  name: string;
  phone: string;
};

type Props = {
  profile: UserProfile;
};

export default function ProfileForm({ profile }: Props) {
  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { name: profile.name, phone: profile.phone ?? "" },
    validate: {
      name: (v) => (v.trim().length < 1 ? "Nama tidak boleh kosong" : null),
    },
  });

  const mutation = useCustomMutation("PATCH", "me", { service: "user" }, {}, [
    { method: "custom", path: "me", service: "user" },
  ]);

  const handleSubmit = async (values: FormValues) => {
    await runMutation({
      data: { name: values.name.trim(), phone: values.phone.trim() },
      mutation,
      notifOnSuccess: () => ({ title: "Berhasil", message: "Profil berhasil diperbarui" }),
      notifOnError: { title: "Gagal memperbarui profil" },
    });
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput label="Email" value={profile.email} disabled />
        <TextInput label="Nama" withAsterisk key={form.key("name")} {...form.getInputProps("name")} />
        <TextInput label="No. HP" key={form.key("phone")} {...form.getInputProps("phone")} />
        <Group justify="flex-end">
          <Button type="submit" loading={mutation.isPending}>
            Simpan
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
