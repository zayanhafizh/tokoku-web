"use client";

import { Badge, Box, Button, Grid, GridCol, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconEdit, IconPackage, IconTool, IconKey, IconTrash } from "@tabler/icons-react";
import { useDeleteMutation } from "../../../../../_hooks/query/use-delete-mutation";
import classes from "../../../../_css/show-hover.module.css";
import { Product } from "../../../../../_types/tokoku/product.type";
import { Business } from "../../../../../_types/tokoku/business.type";
import {
  PRICING_UNIT_LABEL,
  PRODUCT_TYPE_LABEL,
} from "../../../../../_constants/enum-label.constant";
import { formatRupiah } from "../../../../../_helpers/number.helper";
import ProductEditModal from "../ProductEditModal/ProductEditModal";

type Props = {
  item: Product;
  business: Business;
};

const TYPE_ICON = {
  GOODS: <IconPackage size={18} />,
  SERVICE: <IconTool size={18} />,
  RENTAL: <IconKey size={18} />,
};

export default function ProductItem({ item, business }: Props) {
  const deleteMutation = useDeleteMutation(item.id, { service: "product" }, {}, [
    { service: "product", method: "list" },
  ]);

  const openEditModal = () => {
    modals.open({
      title: "Edit Produk",
      children: <ProductEditModal item={item} business={business} />,
      size: "lg",
    });
  };

  const openDeleteModal = () => {
    modals.openContextModal({
      modal: "confirmDelete",
      title: "Hapus Produk",
      centered: true,
      innerProps: {
        keyToDelete: item.sku,
        body: `Produk "${item.name}" akan diarsipkan dan tidak muncul lagi di kasir. Riwayat transaksi tetap tersimpan.`,
        onDelete: async () => {
          await deleteMutation.mutateAsync({ data: {} });
        },
        messageOnSuccess: {
          title: "Berhasil",
          message: `Produk ${item.name} berhasil dihapus`,
        },
        messageOnError: {
          title: "Gagal menghapus produk",
        },
      },
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content" style={{ display: "flex", alignItems: "center" }}>
          <ThemeIcon size={36} radius="md" variant="light">
            {TYPE_ICON[item.type]}
          </ThemeIcon>
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Group gap="xs">
              <Text size="sm" fw={500} lineClamp={1}>
                {item.name}
              </Text>
              <Badge size="xs" variant="light" color="gray">
                {PRODUCT_TYPE_LABEL[item.type]}
              </Badge>
              {item.trackStock && (
                <Badge size="xs" variant="light" color="blue">
                  Stok
                </Badge>
              )}
            </Group>
            <Text size="xs" c="dimmed" lineClamp={1}>
              {item.sku}
              {item.category ? ` • ${item.category.name}` : ""}
              {item.durationMinutes ? ` • ${item.durationMinutes} menit` : ""}
            </Text>
          </Stack>
        </GridCol>

        <GridCol span="content">
          <Stack gap={0} align="flex-end">
            <Text size="sm" fw={600}>
              {formatRupiah(item.price)}
            </Text>
            <Text size="xs" c="dimmed">
              {PRICING_UNIT_LABEL[item.pricingUnit]}
              {item.unit ? ` (${item.unit})` : ""}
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
