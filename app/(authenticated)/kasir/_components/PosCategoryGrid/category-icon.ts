import {
  Icon,
  IconBabyCarriage,
  IconBasket,
  IconBath,
  IconBottle,
  IconBowlChopsticks,
  IconBread,
  IconCandy,
  IconCategory,
  IconCoffee,
  IconHome,
  IconMilk,
  IconPaperBag,
  IconPencil,
  IconPill,
  IconSalt,
  IconSnowflake,
} from "@tabler/icons-react";

const CATEGORY_ICON_RULES: { keywords: string[]; icon: Icon }[] = [
  { keywords: ["kopi", "teh"], icon: IconCoffee },
  { keywords: ["minum"], icon: IconBottle },
  { keywords: ["mi ", "mie", "instan"], icon: IconBowlChopsticks },
  { keywords: ["ringan", "snack", "camilan"], icon: IconPaperBag },
  { keywords: ["biskuit", "roti", "kue"], icon: IconBread },
  { keywords: ["cokelat", "coklat", "permen"], icon: IconCandy },
  { keywords: ["susu", "olahan"], icon: IconMilk },
  { keywords: ["sembako", "beras"], icon: IconBasket },
  { keywords: ["bumbu", "dapur"], icon: IconSalt },
  { keywords: ["beku", "frozen", "es krim"], icon: IconSnowflake },
  { keywords: ["bayi", "anak"], icon: IconBabyCarriage },
  { keywords: ["tubuh", "mandi", "kecantikan"], icon: IconBath },
  { keywords: ["rumah", "kebersihan"], icon: IconHome },
  { keywords: ["obat", "kesehatan"], icon: IconPill },
  { keywords: ["tulis", "atk", "kantor"], icon: IconPencil },
];

const CATEGORY_COLORS = ["teal", "blue", "orange", "grape", "cyan", "lime", "pink", "indigo", "yellow", "red"];

export function categoryIcon(name: string) {
  const normalized = ` ${name.toLowerCase()} `;

  return (
    CATEGORY_ICON_RULES.find((rule) => rule.keywords.some((keyword) => normalized.includes(keyword)))
      ?.icon ?? IconCategory
  );
}

export function categoryColor(index: number) {
  return CATEGORY_COLORS[index % CATEGORY_COLORS.length];
}
