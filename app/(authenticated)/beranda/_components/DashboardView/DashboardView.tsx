"use client";

import { Badge, Button, Card, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import {
  IconAlertTriangle,
  IconCalendarTime,
  IconCash,
  IconHome,
  IconReceipt,
} from "@tabler/icons-react";
import dayjs from "dayjs";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useCustomQuery } from "../../../../_hooks/query/use-custom-query";
import { useListQuery } from "../../../../_hooks/query/use-list-query";
import NoData from "@/app/_components/NoData/NoData";
import PageTitle from "../../../_components/PageTitle/PageTitle";
import RequireWorkspace from "../../../_components/RequireWorkspace/RequireWorkspace";
import { Business } from "../../../../_types/tokoku/business.type";
import { Store } from "../../../../_types/tokoku/store.type";
import { Stock } from "../../../../_types/tokoku/stock.type";
import { StandardResponse } from "../../../../_types/response.type";
import {
  BOOKING_STATUS_COLOR,
  BOOKING_STATUS_LABEL,
  SALE_STATUS_COLOR,
  SALE_STATUS_LABEL,
} from "../../../../_constants/enum-label.constant";
import { formatNumber, formatRupiah, toNumber } from "../../../../_helpers/number.helper";
import StatCard from "../StatCard/StatCard";

export default function DashboardView() {
  const { data: session } = useSession();

  return (
    <Stack>
      <PageTitle
        icon={<IconHome size={28} />}
        title={`Halo, ${session?.user?.name ?? ""}`}
        subtitle={dayjs().format("dddd, D MMMM YYYY")}
      />

      <RequireWorkspace requireStore>
        {({ business, store }) => (
          <DashboardContent key={store.id} business={business} store={store} />
        )}
      </RequireWorkspace>
    </Stack>
  );
}

function DashboardContent({ business, store }: { business: Business; store: Store }) {
  const todayStart = dayjs().startOf("day").toISOString();
  const tomorrowStart = dayjs().add(1, "day").startOf("day").toISOString();

  const saleQuery = useListQuery({
    service: "sale",
    filter: {
      page: 1,
      perPage: 100,
      storeId: store.id,
      createdAt: { gte: todayStart, lt: tomorrowStart },
    },
  });

  const bookingQuery = useListQuery(
    {
      service: "booking",
      filter: {
        page: 1,
        perPage: 5,
        storeId: store.id,
        orderBy: [{ startAt: "asc" }],
        startAt: { gte: todayStart, lt: tomorrowStart },
        status: { in: ["PENDING", "CONFIRMED", "CHECKED_IN"] },
      },
    },
    { enabled: business.enableBooking },
  );

  const lowStockQuery = useCustomQuery<StandardResponse<Stock[]>>(
    "low-stock",
    { service: "stock", filter: { storeId: store.id } },
    { enabled: business.enableStock },
  );

  const sales = saleQuery.data?.data ?? [];
  const validSales = sales.filter((sale) => sale.status !== "VOID");
  const revenue = validSales.reduce((sum, sale) => sum + toNumber(sale.total), 0);
  const unpaidCount = validSales.filter((sale) => sale.status === "PENDING").length;
  const lowStocks = lowStockQuery.data?.data ?? [];
  const bookings = bookingQuery.data?.data ?? [];

  return (
    <Stack>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }}>
        <StatCard
          label="Omzet hari ini"
          value={formatRupiah(revenue)}
          description={store.name}
          icon={<IconCash size={22} />}
        />
        <StatCard
          label="Transaksi"
          value={formatNumber(validSales.length)}
          description={unpaidCount > 0 ? `${unpaidCount} belum lunas` : "Semua lunas"}
          icon={<IconReceipt size={22} />}
          color="blue"
        />
        {business.enableBooking && (
          <StatCard
            label="Booking aktif hari ini"
            value={formatNumber(bookingQuery.data?.pageMeta.totalResultCount ?? 0)}
            icon={<IconCalendarTime size={22} />}
            color="violet"
          />
        )}
        {business.enableStock && (
          <StatCard
            label="Stok menipis"
            value={formatNumber(lowStocks.length)}
            description="Barang di bawah batas minimum"
            icon={<IconAlertTriangle size={22} />}
            color={lowStocks.length > 0 ? "red" : "gray"}
          />
        )}
      </SimpleGrid>

      <Group>
        <Button component={Link} href="/kasir" leftSection={<IconCash size={18} />}>
          Buka kasir
        </Button>
        {business.enableBooking && (
          <Button component={Link} href="/booking" variant="light">
            Lihat jadwal booking
          </Button>
        )}
      </Group>

      <SimpleGrid cols={{ base: 1, md: business.enableBooking ? 2 : 1 }}>
        <Card withBorder>
          <Stack gap="sm">
            <Group justify="space-between">
              <Title order={5}>Transaksi terakhir hari ini</Title>
              <Button component={Link} href="/penjualan" variant="subtle" size="xs">
                Semua
              </Button>
            </Group>
            {sales.length === 0 ? (
              <NoData message="Belum ada transaksi hari ini" wrapperProps={{ py: "md" }} />
            ) : (
              sales.slice(0, 6).map((sale) => (
                <Group key={sale.id} justify="space-between" wrap="nowrap">
                  <Stack gap={0} style={{ minWidth: 0 }}>
                    <Text size="sm" fw={500} lineClamp={1}>
                      {sale.invoiceNo}
                    </Text>
                    <Text size="xs" c="dimmed">
                      {dayjs(sale.createdAt).format("HH:mm")} •{" "}
                      {sale.customer?.name ?? "Tanpa pelanggan"}
                    </Text>
                  </Stack>
                  <Group gap="xs" wrap="nowrap">
                    <Badge size="xs" variant="light" color={SALE_STATUS_COLOR[sale.status]}>
                      {SALE_STATUS_LABEL[sale.status]}
                    </Badge>
                    <Text size="sm" fw={600}>
                      {formatRupiah(sale.total)}
                    </Text>
                  </Group>
                </Group>
              ))
            )}
          </Stack>
        </Card>

        {business.enableBooking && (
          <Card withBorder>
            <Stack gap="sm">
              <Title order={5}>Booking berikutnya</Title>
              {bookings.length === 0 ? (
                <NoData message="Tidak ada booking aktif hari ini" wrapperProps={{ py: "md" }} />
              ) : (
                bookings.map((booking) => (
                  <Group key={booking.id} justify="space-between" wrap="nowrap">
                    <Stack gap={0} style={{ minWidth: 0 }}>
                      <Text size="sm" fw={500} lineClamp={1}>
                        {dayjs(booking.startAt).format("HH:mm")} • {booking.customer.name}
                      </Text>
                      <Text size="xs" c="dimmed" lineClamp={1}>
                        {booking.bookingResource.product.name} • {booking.bookingResource.name}
                      </Text>
                    </Stack>
                    <Badge size="xs" variant="light" color={BOOKING_STATUS_COLOR[booking.status]}>
                      {BOOKING_STATUS_LABEL[booking.status]}
                    </Badge>
                  </Group>
                ))
              )}
            </Stack>
          </Card>
        )}
      </SimpleGrid>

      {business.enableStock && lowStocks.length > 0 && (
        <Card withBorder>
          <Stack gap="sm">
            <Group justify="space-between">
              <Title order={5}>Perlu restok</Title>
              <Button component={Link} href="/stok" variant="subtle" size="xs">
                Kelola stok
              </Button>
            </Group>
            {lowStocks.slice(0, 5).map((stock) => (
              <Group key={stock.id} justify="space-between">
                <Text size="sm">{stock.product.name}</Text>
                <Text size="sm" c="red" fw={600}>
                  {formatNumber(stock.quantity)} / min {formatNumber(stock.minQuantity)}
                </Text>
              </Group>
            ))}
          </Stack>
        </Card>
      )}
    </Stack>
  );
}
