"use client";

import { Badge, Box, Button, Grid, GridCol, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconEye, IconLock, IconUserShield } from "@tabler/icons-react";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import classes from "../../../../_css/show-hover.module.css";
import SuperAdminPermissionModal from "../SuperAdminPermissionModal/SuperAdminPermissionModal";

export default function SuperAdminRoleItem() {
  const superAdminQuery = useListQuery({
    service: "user",
    filter: { page: 1, perPage: 1, isSuperAdmin: true },
  });

  const superAdminCount = superAdminQuery.data?.pageMeta.totalResultCount;

  const openPermissionModal = () => {
    modals.open({
      title: "Izin Peran Super Admin",
      children: <SuperAdminPermissionModal />,
      size: "xl",
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content" style={{ display: "flex", alignItems: "center" }}>
          <ThemeIcon size={36} radius="md" variant="light" color="violet">
            <IconUserShield size={18} />
          </ThemeIcon>
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Group gap="xs">
              <Text size="sm" fw={500} lineClamp={1}>
                Super Admin
              </Text>
              <Badge size="xs" variant="light" color="violet" leftSection={<IconLock size={10} />}>
                Peran sistem
              </Badge>
            </Group>
            <Text size="xs" c="dimmed" lineClamp={1}>
              Semua akses di seluruh usaha
              {superAdminCount !== undefined ? ` • ${superAdminCount} user` : ""}
            </Text>
          </Stack>
        </GridCol>
      </Grid>

      <Group className={classes.showOnHover} p="sm" gap="xs" align="center">
        <Button leftSection={<IconEye size={14} />} size="xs" variant="light" onClick={openPermissionModal}>
          Lihat izin
        </Button>
      </Group>
    </Box>
  );
}
