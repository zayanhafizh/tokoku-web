import { ActionIcon, Group, Stack, Text, Title } from "@mantine/core"
import React, { ReactNode } from "react"
import Breadcrumbs from "../Breadcrumbs/Breadcrumbs"

type Props = {
  icon: ReactNode,
  title: string,
  subtitle: string,
  rightSection?: ReactNode,
  breadcrumbsItems?: {
    title: string;
    href?: string;
  }[]
}

const PageTitle: React.FC<Props> = ({ icon, title, subtitle, breadcrumbsItems, rightSection }) => {
  return (
    <Stack gap={"md"}>
      {breadcrumbsItems && breadcrumbsItems.length > 0 && (
        <Breadcrumbs
          items={breadcrumbsItems}
        />
      )}
      <Group justify="space-between" wrap="wrap">
        <Group gap={"md"}>
          <ActionIcon
            variant="gradient"
            size={44}
            aria-label="Gradient action icon"
            gradient={{ from: 'teal', to: 'lime', deg: 80 }}
            hiddenFrom="sm"
          >
            {icon}
          </ActionIcon>
          <ActionIcon
            variant="gradient"
            size={56}
            aria-label="Gradient action icon"
            gradient={{ from: 'teal', to: 'lime', deg: 80 }}
            visibleFrom="sm"
          >
            {icon}
          </ActionIcon>
          <Stack gap={0} style={{ flex: 1, minWidth: 0 }}>
            <Text size="sm" c={"gray"}>{subtitle}</Text>
            <Title order={2} fz={{ base: "lg", sm: "2xl" }} style={{ wordBreak: "break-word" }}>{title}</Title>
          </Stack>
        </Group>

        {rightSection && (
          rightSection
        )}
      </Group>
    </Stack>
  )
}

export default PageTitle