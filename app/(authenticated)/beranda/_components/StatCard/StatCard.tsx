import { Card, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import React from "react";

type Props = {
  label: string;
  value: React.ReactNode;
  description?: React.ReactNode;
  icon: React.ReactNode;
  color?: string;
};

export default function StatCard({ label, value, description, icon, color }: Props) {
  return (
    <Card withBorder padding="md">
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <Stack gap={2}>
          <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
            {label}
          </Text>
          <Text size="xl" fw={700}>
            {value}
          </Text>
          {description && (
            <Text size="xs" c="dimmed">
              {description}
            </Text>
          )}
        </Stack>
        <ThemeIcon size={40} radius="md" variant="light" color={color}>
          {icon}
        </ThemeIcon>
      </Group>
    </Card>
  );
}
