import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import CategoryList from "./_components/CategoryList/CategoryList";

export const metadata: Metadata = { title: "Kategori" };

export default function CategoryPage() {
  return (
    <Container>
      <Stack>
        <CategoryList />
      </Stack>
    </Container>
  );
}
