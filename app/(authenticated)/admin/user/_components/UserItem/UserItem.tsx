"use client";

import { Avatar, Badge, Box, Button, Grid, GridCol, Group, Stack, Text, Tooltip } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconEdit, IconKey, IconTrash } from "@tabler/icons-react";
import { useDeleteMutation } from "../../../../../_hooks/query/use-delete-mutation";
import classes from "../../../../_css/show-hover.module.css";
import { ManagedUser } from "../../../../../_types/tokoku/user.type";
import { formatDate } from "../../../../../_helpers/date.helper";
import UserEditModal from "../UserEditModal/UserEditModal";
import UserResetPasswordModal from "../UserResetPasswordModal/UserResetPasswordModal";

type Props = {
  item: ManagedUser;
  isCurrentUser: boolean;
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]!.toUpperCase())
    .join("");

export default function UserItem({ item, isCurrentUser }: Props) {
  const deleteMutation = useDeleteMutation(item.id, { service: "user" }, {}, [
    { service: "user", method: "list" },
  ]);

  const { listOwnedBusiness, listStoreMember, ...activityCount } = item._count;
  const hasActivity = Object.values(item._count).some((count) => count > 0);
  const hasTransactions = Object.values(activityCount).some((count) => count > 0);
  const hasRole = !!item.systemRole || item.listOwnedBusiness.length > 0 || item.listStoreMember.length > 0;

  const openEditModal = () => {
    modals.open({
      title: "Edit User",
      children: <UserEditModal item={item} isCurrentUser={isCurrentUser} />,
      size: "md",
    });
  };

  const openResetPasswordModal = () => {
    modals.open({
      title: "Reset Password",
      children: <UserResetPasswordModal item={item} />,
      size: "md",
    });
  };

  const openDeleteModal = () => {
    modals.openContextModal({
      modal: "confirmDelete",
      title: "Hapus User",
      centered: true,
      innerProps: {
        keyToDelete: item.email,
        body: `Akun "${item.name}" akan dihapus permanen.`,
        onDelete: async () => {
          await deleteMutation.mutateAsync({ data: {} });
        },
        messageOnSuccess: { title: "Berhasil", message: `User ${item.name} berhasil dihapus` },
        messageOnError: { title: "Gagal menghapus user" },
      },
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content" style={{ display: "flex", alignItems: "center" }}>
          <Avatar radius="md" color={item.isActive ? "teal" : "gray"} variant="light">
            {getInitials(item.name)}
          </Avatar>
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Group gap="xs">
              <Text size="sm" fw={500} lineClamp={1} c={item.isActive ? undefined : "dimmed"}>
                {item.name}
              </Text>
              {isCurrentUser && (
                <Badge size="xs" variant="outline" color="gray">
                  Anda
                </Badge>
              )}
              {!item.isActive && (
                <Badge size="xs" variant="light" color="red">
                  Nonaktif
                </Badge>
              )}
            </Group>
            <Text size="xs" c="dimmed" lineClamp={1}>
              {[item.email, item.phone].filter(Boolean).join(" • ")}
            </Text>
            <Text size="xs" c="dimmed" lineClamp={1}>
              Terdaftar {formatDate(item.createdAt)}
              {hasTransactions ? " • punya riwayat transaksi" : ""}
            </Text>
            <Group gap={4} mt={4}>
              {item.systemRole && (
                <Badge size="sm" variant="light" color="violet">
                  {item.systemRole.name}
                </Badge>
              )}
              {item.listOwnedBusiness.map((business) => (
                <Badge key={business.id} size="sm" variant="light" color="teal">
                  Pemilik • {business.name}
                </Badge>
              ))}
              {item.listStoreMember.map((member) => (
                <Tooltip key={member.id} label={member.store.business.name} withArrow>
                  <Badge size="sm" variant="light" color="blue">
                    {member.role.name} • {member.store.name}
                  </Badge>
                </Tooltip>
              ))}
              {!hasRole && (
                <Badge size="sm" variant="light" color="gray">
                  Belum punya peran
                </Badge>
              )}
            </Group>
          </Stack>
        </GridCol>
      </Grid>

      <Group className={classes.showOnHover} p="sm" gap="xs" align="center">
        <Button leftSection={<IconEdit size={14} />} size="xs" variant="light" onClick={openEditModal}>
          Edit
        </Button>
        <Button
          leftSection={<IconKey size={14} />}
          size="xs"
          variant="light"
          color="orange"
          onClick={openResetPasswordModal}
        >
          Reset password
        </Button>
        {!isCurrentUser && !hasActivity && (
          <Button
            leftSection={<IconTrash size={14} />}
            size="xs"
            variant="light"
            color="red"
            onClick={openDeleteModal}
            loading={deleteMutation.isPending}
          >
            Hapus
          </Button>
        )}
      </Group>
    </Box>
  );
}
