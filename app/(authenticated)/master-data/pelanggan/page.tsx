import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import CustomerList from "./_components/CustomerList/CustomerList";

export const metadata: Metadata = { title: "Pelanggan" };

export default function CustomerPage() {
  return (
    <Container>
      <Stack>
        <CustomerList />
      </Stack>
    </Container>
  );
}
