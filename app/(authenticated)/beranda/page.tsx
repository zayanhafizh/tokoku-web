import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import DashboardView from "./_components/DashboardView/DashboardView";

export const metadata: Metadata = { title: "Beranda" };

export default function DashboardPage() {
  return (
    <Container size="lg">
      <Stack>
        <DashboardView />
      </Stack>
    </Container>
  );
}
