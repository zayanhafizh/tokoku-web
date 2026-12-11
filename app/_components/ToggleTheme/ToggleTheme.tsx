import {
  ActionIcon,
  ActionIconProps,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";
import classes from "./ToggleTheme.module.css";

type Props = Omit<ActionIconProps, "children">;

export default function ToggleTheme(props: Props) {
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("light", {
    getInitialValueInEffect: true,
  });

  return (
    <ActionIcon
      variant="default"
      aria-label="Toggle color scheme"
      onClick={() => setColorScheme(computedColorScheme === "light" ? "dark" : "light")}
      {...props}
    >
      <IconSun className={classes.light} size={20} />
      <IconMoon className={classes.dark} size={20} />
    </ActionIcon>
  );
}
