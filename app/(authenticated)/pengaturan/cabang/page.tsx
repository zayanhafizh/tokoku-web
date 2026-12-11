import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import StoreList from "./_components/StoreList/StoreList";

export const metadata: Metadata = { title: "Cabang" };

export default function StorePage() {
  return (
    <Container>
      <Stack>
        <StoreList />
      </Stack>
    </Container>
  );
}
