"use client";

import { Avatar, Badge, Box, Button, Grid, GridCol, Group, Stack, Text } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import { useDeleteMutation } from "../../../../../_hooks/query/use-delete-mutation";
import classes from "../../../../_css/show-hover.module.css";
import { StoreMember } from "../../../../../_types/tokoku/store-member.type";
import StoreMemberEditModal from "../StoreMemberEditModal/StoreMemberEditModal";

type Props = {
  item: StoreMember;
  businessId: string;
};

export default function StoreMemberItem({ item, businessId }: Props) {
  const deleteMutation = useDeleteMutation(item.id, { service: "store-member" }, {}, [
    { service: "store-member", method: "list" },
  ]);

  const openEditModal = () => {
    modals.open({
      title: "Ubah Peran Anggota",
      children: <StoreMemberEditModal item={item} businessId={businessId} />,
      size: "md",
    });
  };

  const openDeleteModal = () => {
    modals.openContextModal({
      modal: "confirmDelete",
      title: "Keluarkan Anggota",
      centered: true,
      innerProps: {
        keyToDelete: item.user.email,
        body: `${item.user.name} tidak akan bisa lagi mengakses cabang ${item.store.name}.`,
        onDelete: async () => {
          await deleteMutation.mutateAsync({ data: {} });
        },
        messageOnSuccess: {
          title: "Berhasil",
          message: `${item.user.name} dikeluarkan dari cabang`,
        },
        messageOnError: {
          title: "Gagal mengeluarkan anggota",
        },
      },
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content" style={{ display: "flex", alignItems: "center" }}>
          <Avatar name={item.user.name} color="initials" radius="md" />
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Text size="sm" fw={500} lineClamp={1}>
              {item.user.name}
            </Text>
            <Text size="xs" c="dimmed" lineClamp={1}>
              {item.user.email}
            </Text>
          </Stack>
        </GridCol>

        <GridCol span="content">
          <Badge variant="light">{item.role.name}</Badge>
        </GridCol>
      </Grid>

      <Group className={classes.showOnHover} p="sm" gap="xs" align="center">
        <Button leftSection={<IconEdit size={14} />} size="xs" variant="light" onClick={openEditModal}>
          Ubah peran
        </Button>
        <Button
          leftSection={<IconTrash size={14} />}
          size="xs"
          variant="light"
          color="red"
          onClick={openDeleteModal}
          loading={deleteMutation.isPending}
        >
          Keluarkan
        </Button>
      </Group>
    </Box>
  );
}
