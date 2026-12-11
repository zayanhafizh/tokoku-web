import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import StoreMemberList from "./_components/StoreMemberList/StoreMemberList";

export const metadata: Metadata = { title: "Anggota Cabang" };

export default function StoreMemberPage() {
  return (
    <Container>
      <Stack>
        <StoreMemberList />
      </Stack>
    </Container>
  );
}
