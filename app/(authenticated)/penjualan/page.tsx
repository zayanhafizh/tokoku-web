import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import SaleList from "./_components/SaleList/SaleList";

export const metadata: Metadata = { title: "Penjualan" };

export default function SalePage() {
  return (
    <Container size="lg">
      <Stack>
        <SaleList />
      </Stack>
    </Container>
  );
}
