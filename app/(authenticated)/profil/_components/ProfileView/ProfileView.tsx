"use client";

import { Badge, Card, Group, Stack, Text, Title } from "@mantine/core";
import { IconUserCircle } from "@tabler/icons-react";
import { useCustomQuery } from "../../../../_hooks/query/use-custom-query";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import PageTitle from "../../../_components/PageTitle/PageTitle";
import { StandardResponse } from "../../../../_types/response.type";
import { UserProfile } from "../../../../_types/tokoku/user.type";
import ChangePasswordForm from "../ChangePasswordForm/ChangePasswordForm";
import ProfileForm from "../ProfileForm/ProfileForm";

export default function ProfileView() {
  const profileQuery = useCustomQuery<StandardResponse<UserProfile>>("me", { service: "user" });
  const profile = profileQuery.data?.data;

  return (
    <Stack>
      <PageTitle icon={<IconUserCircle size={28} />} title="Profil" subtitle="Akun saya" />

      {profileQuery.isLoading && <LoaderDots py="xl" />}

      {profile && (
        <>
          <Card withBorder>
            <Stack>
              <Title order={4}>Data diri</Title>
              <ProfileForm profile={profile} />
            </Stack>
          </Card>

          <Card withBorder>
            <Stack gap="xs">
              <Title order={4}>Akses usaha</Title>
              {profile.listOwnedBusiness.map((business) => (
                <Group key={business.id} justify="space-between">
                  <Text size="sm">{business.name}</Text>
                  <Badge variant="light">Pemilik</Badge>
                </Group>
              ))}
              {profile.listStoreMember.map((member) => (
                <Group key={member.id} justify="space-between">
                  <Text size="sm">{member.store.name}</Text>
                  <Badge variant="light" color="gray">
                    {member.role.name}
                  </Badge>
                </Group>
              ))}
              {profile.listOwnedBusiness.length + profile.listStoreMember.length === 0 && (
                <Text size="sm" c="dimmed">
                  Belum ada usaha maupun cabang.
                </Text>
              )}
            </Stack>
          </Card>

          <Card withBorder>
            <Stack>
              <Title order={4}>Ganti password</Title>
              <ChangePasswordForm />
            </Stack>
          </Card>
        </>
      )}
    </Stack>
  );
}
