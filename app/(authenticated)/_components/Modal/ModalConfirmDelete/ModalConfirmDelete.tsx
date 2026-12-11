"use client";

import { ContextModalProps } from "@mantine/modals";
import React, { ReactNode } from "react";
import { Stack, Group, Button, Text, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { NotificationData } from "@mantine/notifications";
import { showNotification } from "../../../../_libs/notifications";
import { getErrorMessage } from "../../../../_libs/api-error";

export type ModalConfirmDeleteProps = ContextModalProps<{
  keyToDelete: string;
  body?: ReactNode;
  onDelete: () => Promise<void>;
  messageOnSuccess: NotificationData;
  messageOnError: Omit<NotificationData, "message">;
}>;

const ModalConfirmDelete = ({
  context,
  id,
  innerProps,
}: ModalConfirmDeleteProps) => {
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm({
    initialValues: {
      keyToDelete: "",
    },
    validate: {
      keyToDelete: (value: string) =>
        value === innerProps.keyToDelete
          ? null
          : "Yang anda ketikkan tidak sesuai",
    },
  });

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      await innerProps.onDelete();

      showNotification({
        type: "success",
        options: innerProps.messageOnSuccess,
      });

      context.closeModal(id);
    } catch (error: unknown) {
      showNotification({
        type: "error",
        options: {
          ...innerProps.messageOnError,
          message: getErrorMessage(error),
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap={20}>
        {innerProps.body && <Text size="sm">{innerProps.body}</Text>}

        <TextInput
          description={
            <>
              Silakan ketikkan <b>{innerProps.keyToDelete} </b> untuk
              menghapusnya
            </>
          }
          withAsterisk
          {...form.getInputProps("keyToDelete")}
        />

        <Group justify="right">
          <Button
            disabled={isLoading}
            onClick={() => context.closeModal(id)}
            variant="default"
          >
            Batal
          </Button>

          <Button
            color="red"
            type="submit"
            loading={isLoading}
            disabled={form.values.keyToDelete !== innerProps.keyToDelete}
          >
            Hapus
          </Button>
        </Group>
      </Stack>
    </form>
  );
};

export default ModalConfirmDelete;
