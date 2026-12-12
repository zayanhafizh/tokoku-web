"use client";

import { Box, Button, Grid, GridCol, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconCategory, IconEdit, IconListCheck, IconTrash } from "@tabler/icons-react";
import { useDeleteMutation } from "../../../../../_hooks/query/use-delete-mutation";
import classes from "../../../../_css/show-hover.module.css";
import { Category } from "../../../../../_types/tokoku/category.type";
import CategoryEditModal from "../CategoryEditModal/CategoryEditModal";
import CategoryProductModal from "../CategoryProductModal/CategoryProductModal";

type Props = {
  item: Category;
};

export default function CategoryItem({ item }: Props) {
  const deleteMutation = useDeleteMutation(item.id, { service: "category" }, {}, [
    { service: "category", method: "list" },
  ]);

  const openEditModal = () => {
    modals.open({
      title: "Edit Kategori",
      children: <CategoryEditModal item={item} />,
      size: "md",
    });
  };

  const openProductModal = () => {
    modals.open({
      title: `Atur Produk: ${item.name}`,
      children: <CategoryProductModal item={item} />,
      size: "lg",
    });
  };

  const openDeleteModal = () => {
    modals.openContextModal({
      modal: "confirmDelete",
      title: "Hapus Kategori",
      centered: true,
      innerProps: {
        keyToDelete: item.name,
        body: `Kategori yang dihapus akan dilepas dari produknya. Hapus kategori "${item.name}"?`,
        onDelete: async () => {
          await deleteMutation.mutateAsync({ data: {} });
        },
        messageOnSuccess: {
          title: "Berhasil",
          message: `Kategori ${item.name} berhasil dihapus`,
        },
        messageOnError: {
          title: "Gagal menghapus kategori",
        },
      },
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content" style={{ display: "flex", alignItems: "center" }}>
          <ThemeIcon size={36} radius="md" variant="light">
            <IconCategory size={18} />
          </ThemeIcon>
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Text size="sm" fw={500} lineClamp={1}>
              {item.name}
            </Text>
            <Text size="xs" c="dimmed" lineClamp={1}>
              {item._count.listProduct} produk
            </Text>
          </Stack>
        </GridCol>
      </Grid>

      <Group className={classes.showOnHover} p="sm" gap="xs" align="center">
        <Button leftSection={<IconListCheck size={14} />} size="xs" variant="light" onClick={openProductModal}>
          Atur produk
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
