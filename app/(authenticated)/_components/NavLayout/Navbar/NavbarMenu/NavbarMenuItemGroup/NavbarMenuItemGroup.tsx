"use client";

import { Collapse, Group, isElement, Stack, Text, ThemeIcon } from "@mantine/core";
import { useLocalStorage } from "@mantine/hooks";
import { IconChevronRight } from "@tabler/icons-react";
import React from "react";
import NavbarMenuItemButton from "../NavbarMenuItemButton/NavbarMenuItemButton";
import classes from "./NavbarMenuItemGroup.module.css";

type Props = React.PropsWithChildren<{
  id: string;
  label: React.ReactNode;
  prependIcon?: React.ReactNode;
  active?: boolean;
  isInitiallyOpen?: boolean;
}>;

export default function NavbarMenuItemGroup({
  id,
  label,
  prependIcon,
  children,
  active = false,
  isInitiallyOpen,
}: Props) {
  const [menuStates, setMenuStates] = useLocalStorage<Record<string, boolean>>({
    key: 'menu-opened-state',
    defaultValue: {},
  });

  const opened = menuStates[id] !== undefined ? menuStates[id] : (active || !!isInitiallyOpen);

  const handleToggle = () => {
    setMenuStates((prev) => ({
      ...prev,
      [id]: !opened,
    }));
  };

  if (prependIcon !== undefined && !isElement(prependIcon)) {
    throw new Error("NavbarMenuItemGroup: prependIcon must be a valid React element");
  }

  return (
    <Stack gap={0}>
      <NavbarMenuItemButton onClick={handleToggle}>
        <Group justify="space-between" align="center" wrap="nowrap">
          <Group gap="sm" wrap="nowrap">
            {prependIcon ? (
              <ThemeIcon variant={active ? "filled" : "light"} className={classes.icon}>
                {prependIcon}
              </ThemeIcon>
            ) : null}

            <Text mod={{ active: active }} className={classes.label}>
              {label}
            </Text>
          </Group>

          <ThemeIcon
            mod={{ active: opened }}
            size="xs"
            variant="transparent"
            className={classes.chevron}
          >
            <IconChevronRight />
          </ThemeIcon>
        </Group>
      </NavbarMenuItemButton>

      <Collapse expanded={opened}>
        <Stack gap={0} className={classes.wrapper}>
          {children}
        </Stack>
      </Collapse>
    </Stack>
  );
}
