"use client";

import { Badge, Box, Button, Grid, GridCol, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconEye, IconReceipt } from "@tabler/icons-react";
import classes from "../../../_css/show-hover.module.css";
import { Sale } from "../../../../_types/tokoku/sale.type";
import { SALE_STATUS_COLOR, SALE_STATUS_LABEL } from "../../../../_constants/enum-label.constant";
import { formatRupiah } from "../../../../_helpers/number.helper";
import { formatDateTime } from "../../../../_helpers/date.helper";
import SaleDetailModal from "../SaleDetailModal/SaleDetailModal";

type Props = {
  item: Sale;
};

export default function SaleItem({ item }: Props) {
  const openDetailModal = () => {
    modals.open({
      title: `Transaksi ${item.invoiceNo}`,
      children: <SaleDetailModal saleId={item.id} />,
      size: "lg",
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content" style={{ display: "flex", alignItems: "center" }}>
          <ThemeIcon size={36} radius="md" variant="light" color={SALE_STATUS_COLOR[item.status]}>
            <IconReceipt size={18} />
          </ThemeIcon>
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Group gap="xs">
              <Text size="sm" fw={500}>
                {item.invoiceNo}
              </Text>
              <Badge size="xs" variant="light" color={SALE_STATUS_COLOR[item.status]}>
                {SALE_STATUS_LABEL[item.status]}
              </Badge>
            </Group>
            <Text size="xs" c="dimmed" lineClamp={1}>
              {formatDateTime(item.createdAt)} • {item.customer?.name ?? "Tanpa pelanggan"} • Kasir{" "}
              {item.cashier.name}
            </Text>
          </Stack>
        </GridCol>

        <GridCol span="content">
          <Text size="sm" fw={600} td={item.status === "VOID" ? "line-through" : undefined}>
            {formatRupiah(item.total)}
          </Text>
        </GridCol>
      </Grid>

      <Group className={classes.showOnHover} p="sm" gap="xs" align="center">
        <Button leftSection={<IconEye size={14} />} size="xs" variant="light" onClick={openDetailModal}>
          Detail
        </Button>
      </Group>
    </Box>
  );
}
