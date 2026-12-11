import { NotificationData } from "@mantine/notifications";
import { UseMutationResult } from "@tanstack/react-query";
import { showNotification } from "./notifications";
import { ApiError, getErrorMessage } from "./api-error";

type Props<T extends UseMutationResult<any, any, any, any>> = {
  data: Record<string, any> | Record<string, any>[] | FormData;
  setIsLoading?: React.Dispatch<React.SetStateAction<boolean>>;
  mutation: T;
  notifOnSuccess: (
    response: T extends UseMutationResult<any, any, any, any>
      ? Awaited<ReturnType<T["mutateAsync"]>>
      : unknown,
  ) => NotificationData;
  notifOnError: Omit<NotificationData, "message">;
};

export const runMutation = async <
  T extends UseMutationResult<any, any, any, any>,
>({
  data,
  setIsLoading,
  mutation,
  notifOnError,
  notifOnSuccess,
}: Props<T>): Promise<boolean> => {
  if (setIsLoading) {
    setIsLoading(true);
  }

  try {
    const response = await mutation.mutateAsync({
      data,
    });

    showNotification({
      type: "success",
      options: notifOnSuccess(response),
    });

    return true;
  } catch (error: unknown) {
    // Penolakan 4xx adalah jawaban wajar dari server dan sudah disampaikan lewat
    // notifikasi, jadi yang dicatat hanya kegagalan yang benar-benar tidak diduga.
    // Gangguan jaringan memakai status 0, jadi tetap ikut tercatat.
    const ditolakServer =
      error instanceof ApiError && error.status >= 400 && error.status < 500;

    if (!ditolakServer) {
      console.error("Error in runMutation:", error);
    }

    showNotification({
      type: "error",
      options: { ...notifOnError, message: getErrorMessage(error) },
    });

    return false;
  } finally {
    if (setIsLoading) {
      setIsLoading(false);
    }
  }
};
