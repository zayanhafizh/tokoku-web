"use client";

import { Card, Group, SimpleGrid, Text, ThemeIcon, UnstyledButton } from "@mantine/core";
import { IconChevronRight, IconLayoutGrid } from "@tabler/icons-react";
import { useListQuery } from "../../../../_hooks/query/use-list-query";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import { Business } from "../../../../_types/tokoku/business.type";
import { formatNumber } from "../../../../_helpers/number.helper";
import { categoryColor, categoryIcon } from "./category-icon";

export type SelectedCategory = { id: string; name: string } | "ALL";

type Props = {
  business: Business;
  onSelect: (category: SelectedCategory) => void;
};

export default function PosCategoryGrid({ business, onSelect }: Props) {
  const categoryQuery = useListQuery({
    service: "category",
    filter: { page: 1, perPage: 100, businessId: business.id, orderBy: [{ name: "asc" }] },
  });

  const productQuery = useListQuery({
    service: "product",
    filter: { page: 1, perPage: 1, businessId: business.id },
  });

  const categories = (categoryQuery.data?.data ?? []).filter(
    (category) => category._count.listProduct > 0,
  );

  if (categoryQuery.isLoading) return <LoaderDots py="xl" />;

  if (categories.length === 0)
    return <NoData withImage message="Belum ada kategori produk" wrapperProps={{ py: "xl" }} />;

  return (
    <SimpleGrid cols={{ base: 2, sm: 3, lg: 4 }} spacing="sm">
      <CategoryCard
        name="Semua produk"
        count={productQuery.data?.pageMeta.totalResultCount}
        color="gray"
        icon={<IconLayoutGrid size={22} />}
        onClick={() => onSelect("ALL")}
      />

      {categories.map((category, index) => {
        const CategoryIcon = categoryIcon(category.name);

        return (
          <CategoryCard
            key={category.id}
            name={category.name}
            count={category._count.listProduct}
            color={categoryColor(index)}
            icon={<CategoryIcon size={22} />}
            onClick={() => onSelect({ id: category.id, name: category.name })}
          />
        );
      })}
    </SimpleGrid>
  );
}

type CategoryCardProps = {
  name: string;
  count?: number;
  color: string;
  icon: React.ReactNode;
  onClick: () => void;
};

function CategoryCard({ name, count, color, icon, onClick }: CategoryCardProps) {
  return (
    <UnstyledButton onClick={onClick}>
      <Card withBorder padding="sm" h="100%">
        <Group gap="sm" wrap="nowrap" h="100%">
          <ThemeIcon size={44} radius="md" variant="light" color={color}>
            {icon}
          </ThemeIcon>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Text size="sm" fw={600} lineClamp={2}>
              {name}
            </Text>
            <Text size="xs" c="dimmed">
              {count === undefined ? "..." : `${formatNumber(count)} produk`}
            </Text>
          </div>
          <IconChevronRight size={16} color="var(--mantine-color-dimmed)" />
        </Group>
      </Card>
    </UnstyledButton>
  );
}
