"use client"

import { Button, Group, Stack, Text } from '@mantine/core'
import { ContextModalProps } from '@mantine/modals'
import { NotificationData } from '@mantine/notifications';
import React, { ReactNode } from 'react'
import { showNotification } from '../../../../_libs/notifications';
import { getErrorMessage } from '../../../../_libs/api-error';

export type ModalConfirmProps = ContextModalProps<{
  data?: Record<string, any> | Array<Record<string, any>> | FormData,
  message?: ReactNode;
  onConfirm: () => Promise<void>;
  messageOnSuccess?: NotificationData;
  messageOnError?: Omit<NotificationData, "message">;
}>;

const ModalKonfirmasi: React.FC<ModalConfirmProps> = ({ innerProps, context, id }) => {
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      await innerProps.onConfirm();

      {
        innerProps.messageOnSuccess && (
          showNotification({
            type: "success",
            options: innerProps.messageOnSuccess
          })
        )
      }

      context.closeModal(id);
    } catch (error: unknown) {
      {
        innerProps.messageOnError && (
          showNotification({
            type: "error",
            options: {
              ...innerProps.messageOnError,
              message: getErrorMessage(error)
            }
          })
        )
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Stack gap={20}>
      <Text size="sm">{innerProps.message ?? "Apakah anda yakin?"}</Text>

      <Group justify="right">
        <Button
          disabled={isLoading}
          onClick={() => context.closeModal(id)}
          variant="default"
        >
          Batal
        </Button>

        <Button onClick={handleSubmit} loading={isLoading}>
          Konfirmasi
        </Button>
      </Group>
    </Stack>
  )
}

export default ModalKonfirmasi
