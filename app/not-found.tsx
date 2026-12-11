"use client";

import { Button, Center, Stack, Text, Title } from "@mantine/core";
import Link from "next/link";

export default function NotFound() {
  return (
    <Center mih="100vh" p="md">
      <Stack align="center" gap="xs">
        <Title order={1}>404</Title>
        <Text c="dimmed">Halaman yang Anda cari tidak ditemukan.</Text>
        <Button component={Link} href="/beranda" mt="md">
          Kembali ke beranda
        </Button>
      </Stack>
    </Center>
  );
}
