"use client";

import { Badge, Box, Button, Grid, GridCol, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconDoor, IconEdit, IconTrash } from "@tabler/icons-react";
import { useDeleteMutation } from "../../../../../_hooks/query/use-delete-mutation";
import classes from "../../../../_css/show-hover.module.css";
import { BookingResource } from "../../../../../_types/tokoku/booking-resource.type";
import { Business } from "../../../../../_types/tokoku/business.type";
import { Store } from "../../../../../_types/tokoku/store.type";
import {
  BOOKING_RESOURCE_TYPE_LABEL,
  PRICING_UNIT_LABEL,
} from "../../../../../_constants/enum-label.constant";
import { formatRupiah } from "../../../../../_helpers/number.helper";
import BookingResourceEditModal from "../BookingResourceEditModal/BookingResourceEditModal";

type Props = {
  item: BookingResource;
  business: Business;
  store: Store;
};

export default function BookingResourceItem({ item, business, store }: Props) {
  const deleteMutation = useDeleteMutation(item.id, { service: "booking-resource" }, {}, [
    { service: "booking-resource", method: "list" },
  ]);

  const duration = item.durationOverride ?? item.product.durationMinutes;

  const openEditModal = () => {
    modals.open({
      title: "Edit Sumber Daya",
      children: <BookingResourceEditModal item={item} business={business} store={store} />,
      size: "lg",
    });
  };

  const openDeleteModal = () => {
    modals.openContextModal({
      modal: "confirmDelete",
      title: "Hapus Sumber Daya",
      centered: true,
      innerProps: {
        keyToDelete: item.name,
        body: "Sumber daya yang sudah punya booking tidak dapat dihapus, nonaktifkan saja.",
        onDelete: async () => {
          await deleteMutation.mutateAsync({ data: {} });
        },
        messageOnSuccess: {
          title: "Berhasil",
          message: `${item.name} berhasil dihapus`,
        },
        messageOnError: {
          title: "Gagal menghapus sumber daya",
        },
      },
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content" style={{ display: "flex", alignItems: "center" }}>
          <ThemeIcon size={36} radius="md" variant="light" color={item.isActive ? undefined : "gray"}>
            <IconDoor size={18} />
          </ThemeIcon>
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Group gap="xs">
              <Text size="sm" fw={500} lineClamp={1}>
                {item.name}
              </Text>
              <Badge size="xs" variant="light" color="gray">
                {BOOKING_RESOURCE_TYPE_LABEL[item.type]}
              </Badge>
              {!item.isActive && (
                <Badge size="xs" color="gray" variant="outline">
                  Nonaktif
                </Badge>
              )}
            </Group>
            <Text size="xs" c="dimmed" lineClamp={1}>
              {item.product.name}
              {item.provider ? ` • ${item.provider.displayName}` : ""} • Kapasitas {item.capacity}
              {duration ? ` • ${duration} menit` : ""}
            </Text>
          </Stack>
        </GridCol>

        <GridCol span="content">
          <Stack gap={0} align="flex-end">
            <Text size="sm" fw={600}>
              {formatRupiah(item.priceOverride ?? item.product.price)}
            </Text>
            <Text size="xs" c="dimmed">
              {PRICING_UNIT_LABEL[item.product.pricingUnit]}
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
