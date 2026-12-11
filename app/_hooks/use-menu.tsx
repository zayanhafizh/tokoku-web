import {
  IconBuildingStore,
  IconBuildingWarehouse,
  IconCalendarEvent,
  IconCalendarTime,
  IconCash,
  IconCategory,
  IconHome,
  IconPackage,
  IconReceipt,
  IconSettings,
  IconShieldLock,
  IconStack2,
  IconUserCircle,
  IconUsers,
  IconUsersGroup,
  IconUserStar,
  IconBriefcase,
  IconDoor,
  IconUserShield,
} from "@tabler/icons-react";
import { NavbarMenuItemType } from "../(authenticated)/_components/NavLayout/Navbar/NavbarMenu/NavbarMenu.type";
import { useWorkspace } from "./use-workspace";

export function useMenu(): NavbarMenuItemType[] {
  const { activeBusiness, isOwner, isSuperAdmin } = useWorkspace();

  const menus: NavbarMenuItemType[] = [
    { id: "beranda", type: "link", label: "Beranda", href: "/beranda", prependIcon: <IconHome /> },
    { id: "kasir", type: "link", label: "Kasir", href: "/kasir", prependIcon: <IconCash /> },
    {
      id: "penjualan",
      type: "link",
      label: "Penjualan",
      href: "/penjualan",
      prependIcon: <IconReceipt />,
    },
  ];

  if (activeBusiness?.enableBooking) {
    menus.push({
      id: "booking",
      type: "parent",
      label: "Booking",
      prependIcon: <IconCalendarEvent />,
      children: [
        {
          id: "booking/jadwal",
          type: "link",
          label: "Jadwal Booking",
          href: "/booking",
          prependIcon: <IconCalendarTime />,
        },
        {
          id: "booking/sumber-daya",
          type: "link",
          label: "Sumber Daya",
          href: "/booking/sumber-daya",
          prependIcon: <IconDoor />,
        },
        {
          id: "booking/penyedia",
          type: "link",
          label: "Penyedia Jasa",
          href: "/booking/penyedia",
          prependIcon: <IconUserStar />,
        },
      ],
    });
  }

  if (activeBusiness?.enableStock) {
    menus.push({
      id: "stok",
      type: "link",
      label: "Stok",
      href: "/stok",
      prependIcon: <IconStack2 />,
    });
  }

  menus.push({
    id: "master-data",
    type: "parent",
    label: "Master Data",
    prependIcon: <IconBriefcase />,
    children: [
      {
        id: "master-data/produk",
        type: "link",
        label: "Produk",
        href: "/master-data/produk",
        prependIcon: <IconPackage />,
      },
      {
        id: "master-data/kategori",
        type: "link",
        label: "Kategori",
        href: "/master-data/kategori",
        prependIcon: <IconCategory />,
      },
      {
        id: "master-data/pelanggan",
        type: "link",
        label: "Pelanggan",
        href: "/master-data/pelanggan",
        prependIcon: <IconUsers />,
      },
    ],
  });

  const settingChildren: NavbarMenuItemType[] = [
    {
      id: "pengaturan/usaha",
      type: "link",
      label: "Usaha",
      href: "/pengaturan/usaha",
      prependIcon: <IconBuildingWarehouse />,
    },
  ];

  if (isOwner) {
    settingChildren.push({
      id: "pengaturan/cabang",
      type: "link",
      label: "Cabang",
      href: "/pengaturan/cabang",
      prependIcon: <IconBuildingStore />,
    });

    if (!isSuperAdmin) {
      settingChildren.push({
        id: "pengaturan/peran",
        type: "link",
        label: "Peran & Izin",
        href: "/pengaturan/peran",
        prependIcon: <IconShieldLock />,
      });
    }

    settingChildren.push({
      id: "pengaturan/anggota",
      type: "link",
      label: "Anggota Cabang",
      href: "/pengaturan/anggota",
      prependIcon: <IconUsersGroup />,
    });
  }

  if (isSuperAdmin) {
    menus.push({
      id: "admin",
      type: "parent",
      label: "Admin Sistem",
      prependIcon: <IconUserShield />,
      children: [
        {
          id: "admin/user",
          type: "link",
          label: "Kelola User",
          href: "/admin/user",
          prependIcon: <IconUsers />,
        },
        {
          id: "admin/peran",
          type: "link",
          label: "Hak Akses & Peran",
          href: "/admin/peran",
          prependIcon: <IconShieldLock />,
        },
      ],
    });
  }

  menus.push(
    {
      id: "pengaturan",
      type: "parent",
      label: "Pengaturan",
      prependIcon: <IconSettings />,
      children: settingChildren,
    },
    { id: "profil", type: "link", label: "Profil", href: "/profil", prependIcon: <IconUserCircle /> },
  );

  return menus;
}
