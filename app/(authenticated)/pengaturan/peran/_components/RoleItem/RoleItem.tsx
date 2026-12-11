"use client";

import { Badge, Box, Button, Grid, GridCol, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconEdit, IconLock, IconShieldLock, IconTrash } from "@tabler/icons-react";
import { useDeleteMutation } from "../../../../../_hooks/query/use-delete-mutation";
import classes from "../../../../_css/show-hover.module.css";
import { Role } from "../../../../../_types/tokoku/role.type";
import RoleEditModal from "../RoleEditModal/RoleEditModal";
import RolePermissionModal from "../RolePermissionModal/RolePermissionModal";

type Props = {
  item: Role;
  showBusiness?: boolean;
};

export default function RoleItem({ item, showBusiness }: Props) {
  const deleteMutation = useDeleteMutation(item.id, { service: "role" }, {}, [
    { service: "role", method: "list" },
  ]);

  const openEditModal = () => {
    modals.open({
      title: "Edit Peran",
      children: <RoleEditModal item={item} />,
      size: "md",
    });
  };

  const openPermissionModal = () => {
    modals.open({
      title: showBusiness ? `Izin Peran ${item.name} (${item.business.name})` : `Izin Peran ${item.name}`,
      children: <RolePermissionModal item={item} />,
      size: "xl",
    });
  };

  const openDeleteModal = () => {
    modals.openContextModal({
      modal: "confirmDelete",
      title: "Hapus Peran",
      centered: true,
      innerProps: {
        keyToDelete: item.name,
        body: `Peran yang masih dipakai anggota cabang tidak dapat dihapus. Hapus peran "${item.name}"?`,
        onDelete: async () => {
          await deleteMutation.mutateAsync({ data: {} });
        },
        messageOnSuccess: {
          title: "Berhasil",
          message: `Peran ${item.name} berhasil dihapus`,
        },
        messageOnError: {
          title: "Gagal menghapus peran",
        },
      },
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content" style={{ display: "flex", alignItems: "center" }}>
          <ThemeIcon size={36} radius="md" variant="light">
            <IconShieldLock size={18} />
          </ThemeIcon>
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Group gap="xs">
              <Text size="sm" fw={500} lineClamp={1}>
                {item.name}
              </Text>
              {showBusiness && (
                <Badge size="xs" variant="light" color="gray">
                  {item.business.name}
                </Badge>
              )}
            </Group>
            <Text size="xs" c="dimmed" lineClamp={1}>
              {item.listPermission.length} izin • {item._count.listStoreMember} anggota
            </Text>
          </Stack>
        </GridCol>
      </Grid>

      <Group className={classes.showOnHover} p="sm" gap="xs" align="center">
        <Button
          leftSection={<IconLock size={14} />}
          size="xs"
          variant="light"
          onClick={openPermissionModal}
        >
          Izin
        </Button>
        <Button leftSection={<IconEdit size={14} />} size="xs" variant="light" onClick={openEditModal}>
          Edit
        </Button>
        <Button
          leftSection={<IconTrash size={14} />}
          size="xs"
          variant="light"
          color="red"
          onClick={openDeleteModal}
          loading={deleteMutation.isPending}
        >
          Hapus
        </Button>
      </Group>
    </Box>
  );
}
