"use client";

import {
  AppShellNavbar,
  AppShellSection,
  Box,
  ScrollArea,
  Text,
} from "@mantine/core";
import React from "react";
import classes from "./Navbar.module.css";
import NavbarMenu from "./NavbarMenu/NavbarMenu";
import WorkspaceSwitcher from "../../WorkspaceSwitcher/WorkspaceSwitcher";
import { NavbarMenuItemType } from "./NavbarMenu/NavbarMenu.type";

type Props = {
  menuList: NavbarMenuItemType[];
  mobileBurgerOpened?: boolean;
  toggleMobileBurger?: () => void;
  onWidthChange?: (width: number) => void;
  currentWidth?: number;
};

export default function Navbar({
  menuList,
  mobileBurgerOpened,
  toggleMobileBurger,
  onWidthChange,
  currentWidth = 270,
}: Props) {
  const [isResizing, setIsResizing] = React.useState(false);

  const handleMouseDown = React.useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  }, []);

  React.useEffect(() => {
    if (!isResizing || !onWidthChange) return;

    const handleMouseMove = (e: MouseEvent) => {
      const newWidth = e.clientX;
      const clampedWidth = Math.min(Math.max(newWidth, 200), 500);
      onWidthChange(clampedWidth);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing, onWidthChange]);

  return (
    <AppShellNavbar>
      <AppShellSection hiddenFrom="sm" p="sm" className={classes.workspace}>
        <WorkspaceSwitcher vertical />
      </AppShellSection>

      <AppShellSection grow component={ScrollArea}>
        <Box py="sm">
          <NavbarMenu
            menuList={menuList}
            mobileBurgerOpened={mobileBurgerOpened}
            toggleMobileBurger={toggleMobileBurger}
          />
        </Box>
      </AppShellSection>

      <AppShellSection className={classes.footer}>
        <Text c="dimmed" size="xs">
          Tokoku v{process.env.NEXT_PUBLIC_APP_VERSION}
        </Text>
      </AppShellSection>

      {onWidthChange && (
        <Box
          onMouseDown={handleMouseDown}
          visibleFrom="md"
          style={{
            position: "fixed",
            top: 64,
            left: `calc(${currentWidth}px - 2px)`,
            bottom: 0,
            width: "4px",
            cursor: "col-resize",
            backgroundColor: isResizing ? "var(--mantine-color-blue-5)" : "transparent",
            transition: isResizing ? "none" : "background-color 0.2s",
            zIndex: 100,
            pointerEvents: "auto",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "var(--mantine-color-gray-4)";
          }}
          onMouseLeave={(e) => {
            if (!isResizing) {
              e.currentTarget.style.backgroundColor = "transparent";
            }
          }}
        />
      )}
    </AppShellNavbar>
  );
}
