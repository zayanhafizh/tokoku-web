import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import ServiceProviderList from "./_components/ServiceProviderList/ServiceProviderList";

export const metadata: Metadata = { title: "Penyedia Jasa" };

export default function ServiceProviderPage() {
  return (
    <Container>
      <Stack>
        <ServiceProviderList />
      </Stack>
    </Container>
  );
}
