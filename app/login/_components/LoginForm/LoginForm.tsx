"use client";

import { Alert, Anchor, Button, Group, PasswordInput, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconAlertCircle } from "@tabler/icons-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import AuthShell from "@/app/_components/AuthShell/AuthShell";

type FormValues = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/beranda";

  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const form = useForm<FormValues>({
    mode: "uncontrolled",
    initialValues: { email: "", password: "" },
    validate: {
      email: (v) => (/^\S+@\S+$/.test(v.trim()) ? null : "Email tidak valid"),
      password: (v) => (v ? null : "Password wajib diisi"),
    },
  });

  const handleSubmit = async (values: FormValues) => {
    try {
      setLoading(true);
      setError(null);

      const result = await signIn("credentials", {
        email: values.email.trim(),
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        setError(result.code || "Email atau password salah");
        return;
      }

      router.push(callbackUrl);
      router.refresh();
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Masuk ke Tokoku" subtitle="Kelola penjualan, stok, dan booking usaha Anda">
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
            label="Email"
            placeholder="nama@email.com"
            autoComplete="email"
            key={form.key("email")}
            {...form.getInputProps("email")}
          />

          <PasswordInput
            label="Password"
            placeholder="Masukkan password"
            autoComplete="current-password"
            key={form.key("password")}
            {...form.getInputProps("password")}
          />

          <Group justify="space-between" mt="xs">
            <Anchor component={Link} size="sm" href="/daftar">
              Belum punya akun? Daftar
            </Anchor>
            <Button type="submit" loading={loading}>
              Masuk
            </Button>
          </Group>
        </Stack>
      </form>
    </AuthShell>
  );
}
