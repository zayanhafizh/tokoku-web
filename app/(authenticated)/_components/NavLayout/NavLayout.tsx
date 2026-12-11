"use client";

import { AppShell, AppShellMain } from "@mantine/core";
import { useDisclosure, useHotkeys, useLocalStorage } from "@mantine/hooks";
import React from "react";
import Header from "./Header/Header";
import Navbar from "./Navbar/Navbar";
import { useMenu } from "../../../_hooks/use-menu";
import useBreakpoint from "../../../_hooks/use-breakpoint";

type Props = React.PropsWithChildren<{}>;

export default function NavLayout({ children }: Props) {
  const [mobileOpened, { toggle: toggleMobile, close: closeMobile }] = useDisclosure();

  const [desktopOpened, setDesktopOpened] = useLocalStorage({
    key: "navbar-desktop-opened",
    defaultValue: true,
  });

  const [navbarWidth, setNavbarWidth] = useLocalStorage({
    key: "navbar-width",
    defaultValue: 270,
    deserialize: (value) => {
      const parsed = value ? parseInt(value, 10) : 270;
      return Math.min(Math.max(parsed, 200), 500);
    },
  });

  const toggleDesktop = React.useCallback(() => {
    setDesktopOpened((prev) => !prev);
  }, [setDesktopOpened]);

  const menus = useMenu();
  const breakpoint = useBreakpoint();

  useHotkeys([["mod+B", toggleDesktop]]);

  React.useEffect(() => {
    if (breakpoint.isMd && mobileOpened) {
      closeMobile();
    }
  }, [breakpoint.isMd, mobileOpened, closeMobile]);

  return (
    <AppShell
      suppressHydrationWarning
      padding={breakpoint.isMd ? "lg" : "xs"}
      header={{ height: 64 }}
      navbar={{
        width: navbarWidth,
        breakpoint: "md",
        collapsed: { mobile: !mobileOpened, desktop: !desktopOpened },
      }}
      styles={{
        navbar: {
          ...(!breakpoint.isMd &&
            mobileOpened && {
              transform: "translateX(0)",
              visibility: "visible" as const,
            }),
        },
      }}
    >
      <Header
        mobileBurgerProps={{ opened: mobileOpened, onClick: toggleMobile }}
        desktopToggleProps={{ opened: desktopOpened, onClick: toggleDesktop }}
      />

      <Navbar
        menuList={menus}
        mobileBurgerOpened={mobileOpened}
        toggleMobileBurger={toggleMobile}
        onWidthChange={setNavbarWidth}
        currentWidth={navbarWidth}
      />

      <AppShellMain>{children}</AppShellMain>
    </AppShell>
  );
}
