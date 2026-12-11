"use client";

import {
  ActionIcon,
  Avatar,
  Button,
  Divider,
  Popover,
  PopoverDropdown,
  PopoverTarget,
  Stack,
  Text,
} from "@mantine/core";
import { useSession } from "next-auth/react";
import Link from "next/link";
import SignOutButton from "../SignOutButton/SignOutButton";
import classes from "./AvatarActionButton.module.css";

export default function AvatarActionButton() {
  const session = useSession();
  const user = session.data?.user;

  return (
    <Popover width={320} position="bottom" withArrow shadow="md">
      <PopoverTarget>
        <ActionIcon radius="xl" size="lg" variant="subtle" color="gray" aria-label="Akun">
          <Avatar radius="xl" size="md" variant="transparent" color="currentColor" name={user?.name} />
        </ActionIcon>
      </PopoverTarget>

      <PopoverDropdown>
        <Stack gap={0} align="center">
          <Avatar size={96} radius={96} mx="auto" name={user?.name} color="initials" />

          <Text size="lg" className={classes.userName}>
            {user?.name}
          </Text>

          <Text size="sm" className={classes.userEmail}>
            {user?.email}
          </Text>

          <Button component={Link} href="/profil" variant="light" mt="md">
            Profil saya
          </Button>

          <Divider w="100%" mt="md" />

          <SignOutButton variant="outline" color="red" mt="md" mx="auto">
            Keluar
          </SignOutButton>
        </Stack>
      </PopoverDropdown>
    </Popover>
  );
}
