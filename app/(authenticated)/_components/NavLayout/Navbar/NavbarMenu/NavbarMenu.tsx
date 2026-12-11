"use client";

import { Stack } from "@mantine/core";
import { usePathname } from "next/navigation";
import { NavbarMenuItemType } from "./NavbarMenu.type";
import NavbarMenuItemGroup from "./NavbarMenuItemGroup/NavbarMenuItemGroup";
import NavbarMenuItemLink from "./NavbarMenuItemLink/NavbarMenuItemLink";

function isActiveHref(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(href + "/");
}

function findActiveHref(
  pathname: string,
  menuList: NavbarMenuItemType[],
): string | null {
  let best: string | null = null;

  const walk = (list: NavbarMenuItemType[]) => {
    for (const menu of list) {
      if (menu.type === "link") {
        if (
          isActiveHref(pathname, menu.href) &&
          (best === null || menu.href.length > best.length)
        ) {
          best = menu.href;
        }
      } else if (menu.type === "parent") {
        walk(menu.children);
      }
    }
  };

  walk(menuList);
  return best;
}

function menuContainsHref(menu: NavbarMenuItemType, href: string): boolean {
  if (menu.type === "link") {
    return menu.href === href;
  }
  return menu.children.some((child) => menuContainsHref(child, href));
}

type Props = {
  menuList: NavbarMenuItemType[];
  depth?: number;
  mobileBurgerOpened?: boolean;
  toggleMobileBurger?: () => void;
  activeHref?: string | null;
};

export default function NavbarMenu({
  menuList,
  mobileBurgerOpened,
  toggleMobileBurger,
  activeHref: activeHrefProp,
}: Props) {
  const pathname = usePathname();
  const activeHref =
    activeHrefProp !== undefined
      ? activeHrefProp
      : findActiveHref(pathname, menuList);

  return (
    <Stack gap={0}>
      {menuList.map((menu, index) => {
        if (menu.type === "parent") {
          const active =
            activeHref !== null && menuContainsHref(menu, activeHref);

          return (
            <NavbarMenuItemGroup
              key={index}
              id={menu.id}
              label={menu.label}
              prependIcon={menu.prependIcon}
              active={active}
              isInitiallyOpen={menu.isInitiallyOpen}
            >
              <NavbarMenu
                menuList={menu.children}
                activeHref={activeHref}
                mobileBurgerOpened={mobileBurgerOpened}
                toggleMobileBurger={toggleMobileBurger}
              />
            </NavbarMenuItemGroup>
          );
        }

        return (
          <NavbarMenuItemLink
            key={index}
            href={menu.href}
            prependIcon={menu.prependIcon}
            active={menu.href === activeHref}
            mobileBurgerOpened={mobileBurgerOpened}
            toggleMobileBurger={toggleMobileBurger}
          >
            {menu.label}
          </NavbarMenuItemLink>
        );
      })}
    </Stack>
  );
}
