"use client";

import { FC } from "react";
import Link from "next/link";
import { Anchor, Breadcrumbs as BreadcumbsMantine, Text } from "@mantine/core";

interface BreadcrumbsProps {
  items: {
    title: string;
    href?: string;
  }[];
}

const Breadcrumbs: FC<BreadcrumbsProps> = ({ items }) => {
  const breadcrumbItems = items.map((item, index) => {
    if (item.href) {
      return (
        <Anchor component={Link} href={item.href} size="sm" key={index}>
          {item.title}
        </Anchor>
      );
    }

    return (
      <Text c="dimmed" size="sm" key={index}>
        {item.title}
      </Text>
    );
  });

  return <BreadcumbsMantine separator=">">{breadcrumbItems}</BreadcumbsMantine>;
};

export default Breadcrumbs;
