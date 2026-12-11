"use client";

import { Badge, Box, Button, Grid, GridCol, Group, Stack, Text, ThemeIcon } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconAdjustments, IconEdit, IconHistory, IconPackage } from "@tabler/icons-react";
import classes from "../../../_css/show-hover.module.css";
import { Stock } from "../../../../_types/tokoku/stock.type";
import { formatNumber, toNumber } from "../../../../_helpers/number.helper";
import StockAdjustModal from "../StockAdjustModal/StockAdjustModal";
import StockEditModal from "../StockEditModal/StockEditModal";
import StockMovementModal from "../StockMovementModal/StockMovementModal";

type Props = {
  item: Stock;
};

export default function StockItem({ item }: Props) {
  const quantity = toNumber(item.quantity);
  const isLow = quantity <= toNumber(item.minQuantity);
  const unit = item.product.unit ?? "";

  const openAdjustModal = () => {
    modals.open({
      title: `Penyesuaian Stok ${item.product.name}`,
      children: <StockAdjustModal item={item} />,
      size: "md",
    });
  };

  const openEditModal = () => {
    modals.open({
      title: "Ubah Batas Minimum",
      children: <StockEditModal item={item} />,
      size: "sm",
    });
  };

  const openMovementModal = () => {
    modals.open({
      title: `Riwayat Stok ${item.product.name}`,
      children: <StockMovementModal stockId={item.id} />,
      size: "lg",
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content" style={{ display: "flex", alignItems: "center" }}>
          <ThemeIcon size={36} radius="md" variant="light" color={isLow ? "red" : undefined}>
            <IconPackage size={18} />
          </ThemeIcon>
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Group gap="xs">
              <Text size="sm" fw={500} lineClamp={1}>
                {item.product.name}
              </Text>
              {isLow && (
                <Badge size="xs" color="red" variant="light">
                  Menipis
                </Badge>
              )}
            </Group>
            <Text size="xs" c="dimmed">
              {item.product.sku} • Minimum {formatNumber(item.minQuantity)} {unit}
            </Text>
          </Stack>
        </GridCol>

        <GridCol span="content">
          <Text size="lg" fw={700} c={isLow ? "red" : undefined}>
            {formatNumber(quantity)}{" "}
            <Text span size="xs" c="dimmed" fw={400}>
              {unit}
            </Text>
          </Text>
        </GridCol>
      </Grid>

      <Group className={classes.showOnHover} p="sm" gap="xs" align="center">
        <Button
          leftSection={<IconAdjustments size={14} />}
          size="xs"
          variant="light"
          onClick={openAdjustModal}
        >
          Sesuaikan
        </Button>
        <Button leftSection={<IconEdit size={14} />} size="xs" variant="light" onClick={openEditModal}>
          Minimum
        </Button>
        <Button
          leftSection={<IconHistory size={14} />}
          size="xs"
          variant="light"
          color="gray"
          onClick={openMovementModal}
        >
          Riwayat
        </Button>
      </Group>
    </Box>
  );
}
