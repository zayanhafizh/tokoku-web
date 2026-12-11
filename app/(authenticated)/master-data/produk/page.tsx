import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import ProductList from "./_components/ProductList/ProductList";

export const metadata: Metadata = { title: "Produk" };

export default function ProductPage() {
  return (
    <Container>
      <Stack>
        <ProductList />
      </Stack>
    </Container>
  );
}
