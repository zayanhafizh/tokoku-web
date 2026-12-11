"use client";

import { Avatar, Badge, Box, Button, Grid, GridCol, Group, Stack, Text } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconCalendarTime, IconEdit, IconTrash } from "@tabler/icons-react";
import { useDeleteMutation } from "../../../../../_hooks/query/use-delete-mutation";
import classes from "../../../../_css/show-hover.module.css";
import { ServiceProvider } from "../../../../../_types/tokoku/service-provider.type";
import { DAY_OF_WEEK_LABEL } from "../../../../../_constants/enum-label.constant";
import ProviderScheduleModal from "../ProviderScheduleModal/ProviderScheduleModal";
import ServiceProviderEditModal from "../ServiceProviderEditModal/ServiceProviderEditModal";

type Props = {
  item: ServiceProvider;
};

export default function ServiceProviderItem({ item }: Props) {
  const deleteMutation = useDeleteMutation(item.id, { service: "service-provider" }, {}, [
    { service: "service-provider", method: "list" },
  ]);

  const scheduleSummary = item.listProviderSchedule
    .map((s) => `${DAY_OF_WEEK_LABEL[s.dayOfWeek].slice(0, 3)} ${s.startTime}-${s.endTime}`)
    .join(", ");

  const openEditModal = () => {
    modals.open({
      title: "Edit Penyedia Jasa",
      children: <ServiceProviderEditModal item={item} />,
      size: "md",
    });
  };

  const openScheduleModal = () => {
    modals.open({
      title: `Jadwal ${item.displayName}`,
      children: <ProviderScheduleModal providerId={item.id} />,
      size: "lg",
    });
  };

  const openDeleteModal = () => {
    modals.openContextModal({
      modal: "confirmDelete",
      title: "Hapus Penyedia Jasa",
      centered: true,
      innerProps: {
        keyToDelete: item.displayName,
        body: `Penyedia yang sudah terhubung ke sumber daya booking tidak dapat dihapus, nonaktifkan saja.`,
        onDelete: async () => {
          await deleteMutation.mutateAsync({ data: {} });
        },
        messageOnSuccess: {
          title: "Berhasil",
          message: `${item.displayName} berhasil dihapus`,
        },
        messageOnError: {
          title: "Gagal menghapus penyedia jasa",
        },
      },
    });
  };

  return (
    <Box className={classes.root} p={0}>
      <Grid align="center" p="xs" gap="xs">
        <GridCol span="content" style={{ display: "flex", alignItems: "center" }}>
          <Avatar name={item.displayName} color="initials" radius="md" />
        </GridCol>

        <GridCol span="auto">
          <Stack gap={0}>
            <Group gap="xs">
              <Text size="sm" fw={500} lineClamp={1}>
                {item.displayName}
              </Text>
              {!item.isActive && (
                <Badge size="xs" color="gray" variant="light">
                  Nonaktif
                </Badge>
              )}
            </Group>
            <Text size="xs" c="dimmed" lineClamp={1}>
              {item.user.email} • {scheduleSummary || "Jadwal belum diatur"}
            </Text>
          </Stack>
        </GridCol>
      </Grid>

      <Group className={classes.showOnHover} p="sm" gap="xs" align="center">
        <Button
          leftSection={<IconCalendarTime size={14} />}
          size="xs"
          variant="light"
          onClick={openScheduleModal}
        >
          Jadwal
        </Button>
        <Button leftSection={<IconEdit size={14} />} size="xs" variant="light" onClick={openEditModal}>
          Edit
        </Button>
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
      </Group>
    </Box>
  );
}
