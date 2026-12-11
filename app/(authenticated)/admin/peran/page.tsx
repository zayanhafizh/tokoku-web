import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import AdminRoleList from "./_components/AdminRoleList/AdminRoleList";

export const metadata: Metadata = { title: "Hak Akses & Peran" };

export default function AdminRolePage() {
  return (
    <Container>
      <Stack>
        <AdminRoleList />
      </Stack>
    </Container>
  );
}
