"use client";

import { Box, Container, Paper, Stack, Text, Title } from "@mantine/core";
import React from "react";
import TokokuLogo from "../TokokuLogo/TokokuLogo";
import ToggleTheme from "../ToggleTheme/ToggleTheme";

type Props = React.PropsWithChildren<{
  title: string;
  subtitle: string;
}>;

export default function AuthShell({ title, subtitle, children }: Props) {
  return (
    <Box
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background: "light-dark(var(--mantine-color-gray-0), var(--mantine-color-dark-8))",
      }}
    >
      <ToggleTheme
        radius="xl"
        size="lg"
        variant="subtle"
        color="gray"
        pos="absolute"
        top={16}
        right={16}
      />
      <Container size={440} w="100%" py="xl">
        <Stack align="center" mb="xl" gap="xs">
          <TokokuLogo height={88} />
          <Title order={2} ta="center" fw={600}>
            {title}
          </Title>
          <Text c="dimmed" size="sm" ta="center">
            {subtitle}
          </Text>
        </Stack>

        <Paper withBorder shadow="md" p="xl" radius="md">
          {children}
        </Paper>
      </Container>
    </Box>
  );
}
