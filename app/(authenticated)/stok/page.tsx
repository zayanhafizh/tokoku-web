import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import StockList from "./_components/StockList/StockList";

export const metadata: Metadata = { title: "Stok" };

export default function StockPage() {
  return (
    <Container>
      <Stack>
        <StockList />
      </Stack>
    </Container>
  );
}
