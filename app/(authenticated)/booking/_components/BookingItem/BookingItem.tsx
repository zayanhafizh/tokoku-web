"use client";

import {
  Badge,
  Box,
  Button,
  Grid,
  GridCol,
  Group,
  Menu,
  MenuDropdown,
  MenuItem,
  MenuTarget,
  Stack,
  Text,
} from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconChevronDown, IconEdit, IconReceipt } from "@tabler/icons-react";
import dayjs from "dayjs";
import { useCustomMutation } from "../../../../_hooks/query/use-custom-mutation";
import { usePostMutation } from "../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../_libs/mutation";
import classes from "../../../_css/show-hover.module.css";
import { Booking } from "../../../../_types/tokoku/booking.type";
import { BookingStatus } from "../../../../_types/tokoku/enum.type";
import {
  BOOKING_STATUS_COLOR,
  BOOKING_STATUS_LABEL,
  BOOKING_STATUS_TRANSITIONS,
  DEPOSIT_STATUS_LABEL,
} from "../../../../_constants/enum-label.constant";
import { formatRupiah, toNumber } from "../../../../_helpers/number.helper";
import BookingEditModal from "../BookingEditModal/BookingEditModal";

type Props = {
  item: Booking;
};

export default function BookingItem({ item }: Props) {
  const statusMutation = useCustomMutation("PATCH", `${item.id}/status`, { service: "booking" }, {}, [
    { service: "booking", method: "list" },
  ]);

  const saleMutation = usePostMutation({ service: "sale" }, {}, [
    { service: "booking", method: "list" },
    { service: "sale", method: "list" },
  ]);

  const nextStatuses = BOOKING_STATUS_TRANSITIONS[item.status];
  const invoice = item.listSaleItem.find((saleItem) => saleItem.sale.status !== "VOID");
  const canInvoice = !invoice && (item.status === "CHECKED_IN" || item.status === "COMPLETED");

  const changeStatus = (status: BookingStatus) => {
    runMutation({
      data: { status },
      mutation: statusMutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `Status booking ${item.customer.name} menjadi ${BOOKING_STATUS_LABEL[status]}`,
      }),
      notifOnError: { title: "Gagal mengubah status booking" },
    });
  };

  const createInvoice = () => {
    modals.openContextModal({
      modal: "konfirmasi",
      title: "Buat Tagihan",
      centered: true,
      innerProps: {
        message: `Buat transaksi penjualan untuk booking ${item.bookingResource.product.name} atas nama ${item.customer.name}? Pembayaran bisa dicatat di menu Penjualan.`,
        onConfirm: async () => {
          await saleMutation.mutateAsync({
            data: {
              storeId: item.storeId,
              customerId: item.customerId,
              items: [{ productId: item.bookingResource.product.id, bookingId: item.id, qty: 1 }],
            },
          });
        },
        messageOnSuccess: { title: "Berhasil", message: "Tagihan booking berhasil dibuat" },
        messageOnError: { title: "Gagal membuat tagihan" },
      },
    });
  };

  const openEditModal = () => {
    modals.open({
      title: "Edit Booking",
      children: <BookingEditModal item={item} />,
      size: "lg",
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content">
          <Stack gap={0} align="center" w={64}>
            <Text size="sm" fw={700}>
              {dayjs(item.startAt).format("HH:mm")}
            </Text>
            <Text size="xs" c="dimmed">
              {dayjs(item.endAt).format("HH:mm")}
            </Text>
            <Text size="xs" c="dimmed">
              {dayjs(item.startAt).format("D MMM")}
            </Text>
          </Stack>
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Group gap="xs">
              <Text size="sm" fw={500} lineClamp={1}>
                {item.customer.name}
              </Text>
              <Badge size="xs" variant="light" color={BOOKING_STATUS_COLOR[item.status]}>
                {BOOKING_STATUS_LABEL[item.status]}
              </Badge>
              {invoice && (
                <Badge size="xs" variant="outline" color="gray">
                  {invoice.sale.invoiceNo}
                </Badge>
              )}
            </Group>
            <Text size="xs" c="dimmed" lineClamp={1}>
              {item.bookingResource.product.name} • {item.bookingResource.name}
              {item.bookingResource.provider ? ` • ${item.bookingResource.provider.displayName}` : ""}
            </Text>
            {(toNumber(item.depositAmount) > 0 || item.notes) && (
              <Text size="xs" c="dimmed" lineClamp={1}>
                {toNumber(item.depositAmount) > 0
                  ? `Deposit ${formatRupiah(item.depositAmount)} (${DEPOSIT_STATUS_LABEL[item.depositStatus]})`
                  : ""}
                {toNumber(item.depositAmount) > 0 && item.notes ? " • " : ""}
                {item.notes ?? ""}
              </Text>
            )}
          </Stack>
        </GridCol>
      </Grid>

      <Group className={classes.showOnHover} p="sm" gap="xs" align="center">
        {nextStatuses.length > 0 && (
          <Menu position="bottom-end" withinPortal>
            <MenuTarget>
              <Button
                size="xs"
                variant="light"
                rightSection={<IconChevronDown size={14} />}
                loading={statusMutation.isPending}
              >
                Ubah status
              </Button>
            </MenuTarget>
            <MenuDropdown>
              {nextStatuses.map((status) => (
                <MenuItem key={status} onClick={() => changeStatus(status)}>
                  {BOOKING_STATUS_LABEL[status]}
                </MenuItem>
              ))}
            </MenuDropdown>
          </Menu>
        )}
        {canInvoice && (
          <Button
            leftSection={<IconReceipt size={14} />}
            size="xs"
            variant="light"
            color="teal"
            onClick={createInvoice}
          >
            Tagih
          </Button>
        )}
        {nextStatuses.length > 0 && (
          <Button leftSection={<IconEdit size={14} />} size="xs" variant="light" onClick={openEditModal}>
            Edit
          </Button>
        )}
      </Group>
    </Box>
  );
}
