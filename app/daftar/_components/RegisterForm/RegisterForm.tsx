"use client";

import { Alert, Anchor, Button, Group, PasswordInput, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconAlertCircle } from "@tabler/icons-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import AuthShell from "@/app/_components/AuthShell/AuthShell";
import { normalizeErrorMessage } from "@/app/_libs/api-error";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  password: string;
  passwordConfirmation: string;
};

export default function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { name: "", email: "", phone: "", password: "", passwordConfirmation: "" },
    validate: {
      name: (v) => (v.trim() ? null : "Nama wajib diisi"),
      email: (v) => (/^\S+@\S+$/.test(v.trim()) ? null : "Email tidak valid"),
      password: (v) => (v.length >= 8 ? null : "Password minimal 8 karakter"),
      passwordConfirmation: (v, values) =>
        v === values.password ? null : "Konfirmasi password tidak sama",
    },
  });

  const handleSubmit = async (values: FormValues) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_HOST}/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          password: values.password,
          ...(values.phone.trim() ? { phone: values.phone.trim() } : {}),
        }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        setError(normalizeErrorMessage(body?.message, "Pendaftaran gagal"));
        return;
      }

      const result = await signIn("credentials", {
        email: values.email.trim(),
        password: values.password,
        redirect: false,
      });

      router.push(result?.error ? "/login" : "/pengaturan/usaha");
      router.refresh();
    } catch {
      setError("Tidak dapat terhubung ke server. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Daftar Tokoku" subtitle="Buat akun pemilik usaha, lalu tambahkan usaha Anda">
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          {error && (
            <Alert
              icon={<IconAlertCircle size={16} />}
              color="red"
              variant="light"
              onClose={() => setError(null)}
              withCloseButton
            >
              {error}
            </Alert>
          )}

          <TextInput
            label="Nama"
            placeholder="Nama lengkap"
            withAsterisk
            key={form.key("name")}
            {...form.getInputProps("name")}
          />
          <TextInput
            label="Email"
            placeholder="nama@email.com"
            autoComplete="email"
            withAsterisk
            key={form.key("email")}
            {...form.getInputProps("email")}
          />
          <TextInput
            label="No. HP"
            placeholder="08xxxxxxxxxx"
            key={form.key("phone")}
            {...form.getInputProps("phone")}
          />
          <PasswordInput
            label="Password"
            description="Minimal 8 karakter"
            autoComplete="new-password"
            withAsterisk
            key={form.key("password")}
            {...form.getInputProps("password")}
          />
          <PasswordInput
            label="Konfirmasi password"
            autoComplete="new-password"
            withAsterisk
            key={form.key("passwordConfirmation")}
            {...form.getInputProps("passwordConfirmation")}
          />

          <Group justify="space-between" mt="xs">
            <Anchor component={Link} size="sm" href="/login">
              Sudah punya akun? Masuk
            </Anchor>
            <Button type="submit" loading={loading}>
              Daftar
            </Button>
          </Group>
        </Stack>
      </form>
    </AuthShell>
  );
}
