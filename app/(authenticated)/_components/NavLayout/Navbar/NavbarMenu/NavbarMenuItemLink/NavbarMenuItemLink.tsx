"use client";

import { Group, isElement, ThemeIcon } from "@mantine/core";
import Link from "next/link";
import React from "react";
import NavbarMenuItemButton from "../NavbarMenuItemButton/NavbarMenuItemButton";
import classes from "./NavbarMenuItemLink.module.css";

type Props = React.PropsWithChildren<{
  href: string;
  prependIcon?: React.ReactNode;
  active?: boolean;
  mobileBurgerOpened?: boolean;
  toggleMobileBurger?: () => void;
}>;

export default function NavbarMenuItemLink({
  href,
  prependIcon,
  active,
  children,
  mobileBurgerOpened,
  toggleMobileBurger,
}: Props) {
  if (prependIcon !== undefined && !isElement(prependIcon)) {
    throw new Error("NavbarMenuItemGroup: prependIcon must be a valid React element");
  }

  return (
    <NavbarMenuItemButton
      component={Link}
      href={href}
      mod={{ active: active }}
      onClick={() => {
        if (mobileBurgerOpened && toggleMobileBurger) {
          toggleMobileBurger();
        }
      }}
    >
      <Group gap="sm" wrap="nowrap">
        {prependIcon ? (
          <ThemeIcon variant={active ? "filled" : "light"} className={classes.icon}>
            {prependIcon}
          </ThemeIcon>
        ) : null}

        {children}
      </Group>
    </NavbarMenuItemButton>
  );
}
