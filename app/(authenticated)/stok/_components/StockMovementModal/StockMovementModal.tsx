"use client";

import { Badge, Group, Stack, Table, Text } from "@mantine/core";
import { keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import { useListQuery } from "../../../../_hooks/query/use-list-query";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import StickyPagination from "../../../_components/StickyPagination/StickyPagination";
import { STOCK_MOVEMENT_TYPE_LABEL } from "../../../../_constants/enum-label.constant";
import { formatNumber, toNumber } from "../../../../_helpers/number.helper";
import { formatDateTime } from "../../../../_helpers/date.helper";

type Props = {
  stockId: string;
};

export default function StockMovementModal({ stockId }: Props) {
  const [page, setPage] = useState(1);

  const listQuery = useListQuery(
    { service: "stock-movement", filter: { page, perPage: 10, stockId } },
    { placeholderData: keepPreviousData },
  );

  const items = listQuery.data?.data ?? [];

  if (listQuery.isLoading) return <LoaderDots py="xl" />;

  if (items.length === 0) return <NoData message="Belum ada riwayat" wrapperProps={{ py: "lg" }} />;

  return (
    <Stack>
      <Table striped>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Waktu</Table.Th>
            <Table.Th>Jenis</Table.Th>
            <Table.Th ta="right">Jumlah</Table.Th>
            <Table.Th>Oleh</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {items.map((movement) => {
            const quantity = toNumber(movement.quantity);

            return (
              <Table.Tr key={movement.id}>
                <Table.Td>
                  <Text size="sm">{formatDateTime(movement.createdAt)}</Text>
                  {movement.note && (
                    <Text size="xs" c="dimmed">
                      {movement.note}
                    </Text>
                  )}
                </Table.Td>
                <Table.Td>
                  <Badge size="sm" variant="light" color={quantity >= 0 ? "teal" : "red"}>
                    {STOCK_MOVEMENT_TYPE_LABEL[movement.type]}
                  </Badge>
                </Table.Td>
                <Table.Td ta="right">
                  <Text size="sm" fw={600} c={quantity >= 0 ? "teal" : "red"}>
                    {quantity > 0 ? "+" : ""}
                    {formatNumber(quantity)}
                  </Text>
                </Table.Td>
                <Table.Td>
                  <Text size="sm">{movement.createdBy?.name ?? "-"}</Text>
                </Table.Td>
              </Table.Tr>
            );
          })}
        </Table.Tbody>
      </Table>

      <Group justify="center">
        <StickyPagination page={page} setPage={setPage} listQuery={listQuery} compact />
      </Group>
    </Stack>
  );
}
