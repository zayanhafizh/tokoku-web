import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import UserList from "./_components/UserList/UserList";

export const metadata: Metadata = { title: "Kelola User" };

export default function UserManagementPage() {
  return (
    <Container>
      <Stack>
        <UserList />
      </Stack>
    </Container>
  );
}
