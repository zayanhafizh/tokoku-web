"use client";

import BrandLink from "../../../../_components/BrandLink/BrandLink";
import AvatarActionButton from "../../../../_components/AvatarActionButton/AvatarActionButton";
import WorkspaceSwitcher from "../../WorkspaceSwitcher/WorkspaceSwitcher";
import classes from "./Header.module.css";

import { ActionIcon, AppShellHeader, Burger, BurgerProps, Group, Tooltip } from "@mantine/core";
import {
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
} from "@tabler/icons-react";
import ToggleTheme from "@/app/_components/ToggleTheme/ToggleTheme";

type Props = {
  mobileBurgerProps?: BurgerProps;
  desktopToggleProps?: {
    opened: boolean;
    onClick: () => void;
  };
};

export default function Header({ mobileBurgerProps, desktopToggleProps }: Props) {
  return (
    <AppShellHeader>
      <Group justify="space-between" align="center" wrap="nowrap" className={classes.wrapper}>
        <Group align="center" wrap="nowrap" className={classes.left}>
          <Burger hiddenFrom="md" size="sm" {...mobileBurgerProps} />

          {desktopToggleProps && (
            <Tooltip label="Toggle sidebar (Ctrl+B)" position="right" withArrow>
              <ActionIcon
                onClick={desktopToggleProps.onClick}
                visibleFrom="md"
                size="lg"
                variant="subtle"
                color="gray"
                aria-label="Toggle navigation"
              >
                {desktopToggleProps.opened ? (
                  <IconLayoutSidebarLeftCollapse size={20} />
                ) : (
                  <IconLayoutSidebarLeftExpand size={20} />
                )}
              </ActionIcon>
            </Tooltip>
          )}

          <BrandLink />
        </Group>

        <Group gap="sm" align="center" justify="center" wrap="nowrap">
          <WorkspaceSwitcher />
          <ToggleTheme radius="xl" size="lg" variant="subtle" color="gray" />
          <AvatarActionButton />
        </Group>
      </Group>
    </AppShellHeader>
  );
}
