"use client";

import { Badge, Box, Button, Grid, GridCol, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconBuildingStore, IconEdit, IconTrash } from "@tabler/icons-react";
import { useDeleteMutation } from "../../../../../_hooks/query/use-delete-mutation";
import classes from "../../../../_css/show-hover.module.css";
import { Store } from "../../../../../_types/tokoku/store.type";
import StoreEditModal from "../StoreEditModal/StoreEditModal";

type Props = {
  item: Store;
};

export default function StoreItem({ item }: Props) {
  const deleteMutation = useDeleteMutation(item.id, { service: "store" }, {}, [
    { service: "store", method: "list" },
  ]);

  const openEditModal = () => {
    modals.open({
      title: "Edit Cabang",
      children: <StoreEditModal item={item} />,
      size: "md",
    });
  };

  const openDeleteModal = () => {
    modals.openContextModal({
      modal: "confirmDelete",
      title: "Hapus Cabang",
      centered: true,
      innerProps: {
        keyToDelete: item.name,
        body: `Cabang yang sudah punya transaksi tidak dapat dihapus, nonaktifkan saja. Hapus cabang "${item.name}"?`,
        onDelete: async () => {
          await deleteMutation.mutateAsync({ data: {} });
        },
        messageOnSuccess: {
          title: "Berhasil",
          message: `Cabang ${item.name} berhasil dihapus`,
        },
        messageOnError: {
          title: "Gagal menghapus cabang",
        },
      },
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content" style={{ display: "flex", alignItems: "center" }}>
          <ThemeIcon size={36} radius="md" variant="light" color={item.isActive ? undefined : "gray"}>
            <IconBuildingStore size={18} />
          </ThemeIcon>
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Group gap="xs">
              <Text size="sm" fw={500} lineClamp={1}>
                {item.name}
              </Text>
              {!item.isActive && (
                <Badge size="xs" color="gray" variant="light">
                  Nonaktif
                </Badge>
              )}
            </Group>
            <Text size="xs" c="dimmed" lineClamp={1}>
              {[item.address, item.phone].filter(Boolean).join(" • ") || "Alamat belum diisi"}
            </Text>
          </Stack>
        </GridCol>

        <GridCol span="content" visibleFrom="sm">
          <Text size="xs" c="dimmed">
            {item._count.listStoreMember} anggota
          </Text>
        </GridCol>
      </Grid>

      <Group className={classes.showOnHover} p="sm" gap="xs" align="center">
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
