import { NotificationData, notifications } from "@mantine/notifications";
import { IconCheck, IconExclamationMark } from "@tabler/icons-react";

type Props = {
  type: "success" | "error";
  options: NotificationData;
};

const isMobileViewport = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(max-width: 48em)").matches;

export const showNotification = (props: Props) => {
  notifications.show({
    position: isMobileViewport() ? "top-center" : undefined,
    ...props.options,
    color: props.type === "success" ? "green" : "red",
    icon: props.type === "success" ? <IconCheck /> : <IconExclamationMark />,
  });
};
