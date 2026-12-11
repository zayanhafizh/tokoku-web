import React from "react";

export type GroupTypeNavbarMenuItem = {
  type: "parent";
  id: string;
  label: string;
  children: NavbarMenuItemType[];
  prependIcon?: React.ReactNode;
  isInitiallyOpen?: boolean;
};

export type LinkTypeNavbarMenuItem = {
  type: "link";
  id: string;
  label: string;
  href: string;
  prependIcon?: React.ReactNode;
};

export type NavbarMenuItemType = GroupTypeNavbarMenuItem | LinkTypeNavbarMenuItem;
