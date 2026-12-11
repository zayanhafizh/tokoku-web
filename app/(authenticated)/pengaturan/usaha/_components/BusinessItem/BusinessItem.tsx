"use client";

import { Badge, Box, Button, Grid, GridCol, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconBuildingWarehouse, IconEdit, IconTrash } from "@tabler/icons-react";
import { useDeleteMutation } from "../../../../../_hooks/query/use-delete-mutation";
import classes from "../../../../_css/show-hover.module.css";
import { Business } from "../../../../../_types/tokoku/business.type";
import { BUSINESS_TYPE_LABEL } from "../../../../../_constants/enum-label.constant";
import BusinessEditModal from "../BusinessEditModal/BusinessEditModal";

type Props = {
  item: Business;
  isOwner: boolean;
  canManage: boolean;
};

export default function BusinessItem({ item, isOwner, canManage }: Props) {
  const deleteMutation = useDeleteMutation(item.id, { service: "business" }, {}, [
    { service: "business", method: "list" },
  ]);

  const openEditModal = () => {
    modals.open({
      title: "Edit Usaha",
      children: <BusinessEditModal item={item} />,
      size: "md",
    });
  };

  const openDeleteModal = () => {
    modals.openContextModal({
      modal: "confirmDelete",
      title: "Hapus Usaha",
      centered: true,
      innerProps: {
        keyToDelete: item.name,
        body: `Usaha "${item.name}" hanya bisa dihapus jika belum memiliki cabang, produk, maupun transaksi. Tindakan ini tidak dapat dibatalkan.`,
        onDelete: async () => {
          await deleteMutation.mutateAsync({ data: {} });
        },
        messageOnSuccess: {
          title: "Berhasil",
          message: `Usaha ${item.name} berhasil dihapus`,
        },
        messageOnError: {
          title: "Gagal menghapus usaha",
        },
      },
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content" style={{ display: "flex", alignItems: "center" }}>
          <ThemeIcon size={36} radius="md" variant="light">
            <IconBuildingWarehouse size={18} />
          </ThemeIcon>
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Group gap="xs">
              <Text size="sm" fw={500} lineClamp={1}>
                {item.name}
              </Text>
              {!canManage && (
                <Badge size="xs" variant="light" color="gray">
                  Anggota
                </Badge>
              )}
              {canManage && !isOwner && (
                <Badge size="xs" variant="light" color="violet">
                  Milik pengguna lain
                </Badge>
              )}
            </Group>
            <Text size="xs" c="dimmed" lineClamp={1}>
              {BUSINESS_TYPE_LABEL[item.businessType]} • {item._count.listStore} cabang •{" "}
              {item._count.listProduct} produk
            </Text>
          </Stack>
        </GridCol>

        <GridCol span="content" visibleFrom="sm">
          <Group gap={4}>
            {item.enableStock && (
              <Badge size="sm" variant="light" color="blue">
                Stok
              </Badge>
            )}
            {item.enableBooking && (
              <Badge size="sm" variant="light" color="violet">
                Booking
              </Badge>
            )}
          </Group>
        </GridCol>
      </Grid>

      {canManage && (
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
      )}
    </Box>
  );
}
