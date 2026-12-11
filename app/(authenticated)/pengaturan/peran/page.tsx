import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import RoleList from "./_components/RoleList/RoleList";

export const metadata: Metadata = { title: "Peran & Izin" };

export default function RolePage() {
  return (
    <Container>
      <Stack>
        <RoleList />
      </Stack>
    </Container>
  );
}
