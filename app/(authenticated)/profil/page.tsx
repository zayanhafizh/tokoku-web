import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import ProfileView from "./_components/ProfileView/ProfileView";

export const metadata: Metadata = { title: "Profil" };

export default function ProfilePage() {
  return (
    <Container size="sm">
      <Stack>
        <ProfileView />
      </Stack>
    </Container>
  );
}
