"use client";

import { Box, Button, Grid, GridCol, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconUsers, IconEdit, IconTrash } from "@tabler/icons-react";
import { useDeleteMutation } from "../../../../../_hooks/query/use-delete-mutation";
import classes from "../../../../_css/show-hover.module.css";
import { Customer } from "../../../../../_types/tokoku/customer.type";
import CustomerEditModal from "../CustomerEditModal/CustomerEditModal";

type Props = {
  item: Customer;
};

export default function CustomerItem({ item }: Props) {
  const deleteMutation = useDeleteMutation(item.id, { service: "customer" }, {}, [
    { service: "customer", method: "list" },
  ]);

  const openEditModal = () => {
    modals.open({
      title: "Edit Pelanggan",
      children: <CustomerEditModal item={item} />,
      size: "md",
    });
  };

  const openDeleteModal = () => {
    modals.openContextModal({
      modal: "confirmDelete",
      title: "Hapus Pelanggan",
      centered: true,
      innerProps: {
        keyToDelete: item.name,
        body: `Pelanggan yang sudah punya transaksi atau booking tidak dapat dihapus. Hapus pelanggan "${item.name}"?`,
        onDelete: async () => {
          await deleteMutation.mutateAsync({ data: {} });
        },
        messageOnSuccess: {
          title: "Berhasil",
          message: `Pelanggan ${item.name} berhasil dihapus`,
        },
        messageOnError: {
          title: "Gagal menghapus pelanggan",
        },
      },
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content" style={{ display: "flex", alignItems: "center" }}>
          <ThemeIcon size={36} radius="md" variant="light">
            <IconUsers size={18} />
          </ThemeIcon>
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Text size="sm" fw={500} lineClamp={1}>
              {item.name}
            </Text>
            <Text size="xs" c="dimmed" lineClamp={1}>
              {[item.phone, item.email].filter(Boolean).join(" • ") || "Kontak belum diisi"}
            </Text>
          </Stack>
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
