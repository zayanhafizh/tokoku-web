"use client";

import { Badge, Button, Divider, Group, Stack, Table, Text } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconBan } from "@tabler/icons-react";
import { useCustomMutation } from "../../../../_hooks/query/use-custom-mutation";
import { useDetailQuery } from "../../../../_hooks/query/use-detail-query";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import { SaleDetail } from "../../../../_types/tokoku/sale.type";
import { StandardResponse } from "../../../../_types/response.type";
import {
  PAYMENT_METHOD_LABEL,
  SALE_STATUS_COLOR,
  SALE_STATUS_LABEL,
} from "../../../../_constants/enum-label.constant";
import { formatNumber, formatRupiah, toNumber } from "../../../../_helpers/number.helper";
import { formatDateTime } from "../../../../_helpers/date.helper";
import SalePaymentForm from "../SalePaymentForm/SalePaymentForm";

type Props = {
  saleId: string;
};

export default function SaleDetailModal({ saleId }: Props) {
  const detailQuery = useDetailQuery(saleId, { service: "sale" });
  const sale = (detailQuery.data as StandardResponse<SaleDetail> | undefined)?.data;

  const voidMutation = useCustomMutation("POST", `${saleId}/void`, { service: "sale" }, {}, [
    { service: "sale", method: "list" },
    { service: "sale", method: "detail", id: saleId },
    { service: "stock", method: "list" },
  ]);

  if (detailQuery.isLoading || !sale) return <LoaderDots py="xl" />;

  const paid = sale.listPayment.reduce((sum, payment) => sum + toNumber(payment.amount), 0);
  const remaining = toNumber(sale.total) - paid;

  const openVoidModal = () => {
    modals.openContextModal({
      modal: "konfirmasi",
      title: "Batalkan Transaksi",
      centered: true,
      innerProps: {
        message: `Transaksi ${sale.invoiceNo} akan dibatalkan dan stok barang dikembalikan. Lanjutkan?`,
        onConfirm: async () => {
          await voidMutation.mutateAsync({ data: {} });
        },
        messageOnSuccess: { title: "Berhasil", message: `${sale.invoiceNo} dibatalkan` },
        messageOnError: { title: "Gagal membatalkan transaksi" },
      },
    });
  };

  return (
    <Stack>
      <Group justify="space-between">
        <Stack gap={0}>
          <Text size="sm" c="dimmed">
            {formatDateTime(sale.createdAt)} • {sale.store.name}
          </Text>
          <Text size="sm">
            Pelanggan: {sale.customer?.name ?? "-"} • Kasir: {sale.cashier.name}
          </Text>
        </Stack>
        <Badge color={SALE_STATUS_COLOR[sale.status]} variant="light">
          {SALE_STATUS_LABEL[sale.status]}
        </Badge>
      </Group>

      <Table withTableBorder>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Item</Table.Th>
            <Table.Th ta="right">Qty</Table.Th>
            <Table.Th ta="right">Harga</Table.Th>
            <Table.Th ta="right">Subtotal</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {sale.listSaleItem.map((item) => (
            <Table.Tr key={item.id}>
              <Table.Td>
                <Text size="sm">{item.product.name}</Text>
                {toNumber(item.discount) > 0 && (
                  <Text size="xs" c="dimmed">
                    Diskon {formatRupiah(item.discount)}
                  </Text>
                )}
              </Table.Td>
              <Table.Td ta="right">{formatNumber(item.qty)}</Table.Td>
              <Table.Td ta="right">{formatRupiah(item.unitPrice)}</Table.Td>
              <Table.Td ta="right">{formatRupiah(item.subtotal)}</Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>

      <Stack gap={2}>
        <SummaryRow label="Subtotal" value={formatRupiah(sale.subtotal)} />
        {toNumber(sale.discount) > 0 && (
          <SummaryRow label="Diskon" value={`- ${formatRupiah(sale.discount)}`} />
        )}
        {toNumber(sale.tax) > 0 && <SummaryRow label="Pajak" value={formatRupiah(sale.tax)} />}
        <SummaryRow label="Total" value={formatRupiah(sale.total)} bold />
        <SummaryRow label="Dibayar" value={formatRupiah(paid)} />
        {sale.status !== "VOID" && remaining > 0 && (
          <SummaryRow label="Sisa tagihan" value={formatRupiah(remaining)} bold color="red" />
        )}
      </Stack>

      {sale.listPayment.length > 0 && (
        <>
          <Divider label="Pembayaran" labelPosition="left" />
          {sale.listPayment.map((payment) => (
            <Group key={payment.id} justify="space-between">
              <Stack gap={0}>
                <Text size="sm">{PAYMENT_METHOD_LABEL[payment.method]}</Text>
                <Text size="xs" c="dimmed">
                  {formatDateTime(payment.paidAt)}
                  {payment.reference ? ` • ${payment.reference}` : ""}
                  {toNumber(payment.changeAmount) > 0
                    ? ` • Kembalian ${formatRupiah(payment.changeAmount)}`
                    : ""}
                </Text>
              </Stack>
              <Text size="sm" fw={500}>
                {formatRupiah(payment.amount)}
              </Text>
            </Group>
          ))}
        </>
      )}

      {sale.status === "PENDING" && remaining > 0 && (
        <>
          <Divider label="Tambah pembayaran" labelPosition="left" />
          <SalePaymentForm key={remaining} saleId={sale.id} remaining={remaining} />
        </>
      )}

      <Group justify="flex-end">
        {sale.status !== "VOID" && (
          <Button
            color="red"
            variant="light"
            leftSection={<IconBan size={16} />}
            onClick={openVoidModal}
          >
            Batalkan transaksi
          </Button>
        )}
        <Button variant="default" onClick={() => modals.closeAll()}>
          Tutup
        </Button>
      </Group>
    </Stack>
  );
}

function SummaryRow({
  label,
  value,
  bold,
  color,
}: {
  label: string;
  value: string;
  bold?: boolean;
  color?: string;
}) {
  return (
    <Group justify="space-between">
      <Text size="sm" c={color ?? (bold ? undefined : "dimmed")} fw={bold ? 600 : undefined}>
        {label}
      </Text>
      <Text size="sm" c={color} fw={bold ? 700 : undefined}>
        {value}
      </Text>
    </Group>
  );
}
