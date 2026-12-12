"use client";

import {
  Badge,
  Button,
  Card,
  Group,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  UnstyledButton,
} from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { IconArrowLeft, IconSearch } from "@tabler/icons-react";
import { keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import { useListQuery } from "../../../../_hooks/query/use-list-query";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import ToggleButtonGroup from "@/app/_components/ToggleButtonGroup/ToggleButtonGroup";
import StickyPagination from "../../../_components/StickyPagination/StickyPagination";
import { Business } from "../../../../_types/tokoku/business.type";
import { Product } from "../../../../_types/tokoku/product.type";
import { Store } from "../../../../_types/tokoku/store.type";
import { ProductType } from "../../../../_types/tokoku/enum.type";
import { PRICING_UNIT_LABEL } from "../../../../_constants/enum-label.constant";
import { formatNumber, formatRupiah, toNumber } from "../../../../_helpers/number.helper";
import PosCategoryGrid, { SelectedCategory } from "../PosCategoryGrid/PosCategoryGrid";

// Express mem-parse query string dengan qs yang membatasi array ke 20 elemen, jadi jumlah
// produk per halaman dibatasi agar filter stok `productId.in` tetap terbaca sebagai array.
const PRODUCTS_PER_PAGE = 20;

type Props = {
  business: Business;
  store: Store;
  onSelect: (product: Product) => void;
};

export default function PosProductGrid({ business, store, onSelect }: Props) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [type, setType] = useState<"ALL" | ProductType>("ALL");
  const [category, setCategory] = useState<SelectedCategory | null>(null);
  const [debouncedSearch] = useDebouncedValue(search, 300);

  const showCategories = category === null && !debouncedSearch;

  const productQuery = useListQuery(
    {
      service: "product",
      filter: {
        page,
        perPage: PRODUCTS_PER_PAGE,
        businessId: business.id,
        ...(category && category !== "ALL" ? { categoryId: category.id } : {}),
        ...(type !== "ALL" ? { type } : {}),
        ...(debouncedSearch ? { name: { contains: debouncedSearch, mode: "insensitive" } } : {}),
      },
    },
    { placeholderData: keepPreviousData, enabled: !showCategories },
  );

  const products = productQuery.data?.data ?? [];
  const stockTrackedIds = products.filter((product) => product.trackStock).map((product) => product.id);

  const stockQuery = useListQuery(
    {
      service: "stock",
      filter: {
        page: 1,
        perPage: PRODUCTS_PER_PAGE,
        storeId: store.id,
        productId: { in: stockTrackedIds },
      },
    },
    { enabled: business.enableStock && stockTrackedIds.length > 0 },
  );

  const stockByProductId = new Map(
    (stockQuery.data?.data ?? []).map((stock) => [stock.productId, toNumber(stock.quantity)]),
  );

  const selectCategory = (selected: SelectedCategory | null) => {
    setCategory(selected);
    setPage(1);
  };

  const listTitle =
    category === null ? "Hasil pencarian" : category === "ALL" ? "Semua produk" : category.name;

  return (
    <Stack>
      <Group gap="sm">
        <TextInput
          placeholder="Cari produk..."
          leftSection={<IconSearch size={16} />}
          value={search}
          onChange={(e) => {
            setSearch(e.currentTarget.value);
            setPage(1);
          }}
          style={{ flex: 1 }}
          miw={200}
        />
        <ToggleButtonGroup
          display={showCategories ? "none" : undefined}
          value={type}
          onChange={(value) => {
            setType(value);
            setPage(1);
          }}
          data={[
            { value: "ALL", label: "Semua" },
            { value: "GOODS", label: "Barang" },
            { value: "SERVICE", label: "Jasa" },
            { value: "RENTAL", label: "Sewa" },
          ]}
        />
      </Group>

      {showCategories ? (
        <PosCategoryGrid business={business} onSelect={selectCategory} />
      ) : (
        <>
          <Group gap="xs">
            {category !== null && (
              <Button
                variant="subtle"
                size="xs"
                leftSection={<IconArrowLeft size={14} />}
                onClick={() => selectCategory(null)}
              >
                Kategori
              </Button>
            )}
            <Text fw={600}>{listTitle}</Text>
            {productQuery.data && (
              <Text size="sm" c="dimmed">
                {formatNumber(productQuery.data.pageMeta.totalResultCount)} produk
              </Text>
            )}
          </Group>

          {productQuery.isLoading && <LoaderDots py="xl" />}

          {!productQuery.isLoading && products.length === 0 && (
            <NoData withImage message="Produk tidak ditemukan" wrapperProps={{ py: "xl" }} />
          )}

          <SimpleGrid cols={{ base: 2, sm: 3, lg: 4 }} spacing="sm">
            {products.map((product) => {
              const stock = product.trackStock ? (stockByProductId.get(product.id) ?? 0) : null;
              const outOfStock = stock !== null && stock <= 0;

              return (
                <UnstyledButton
                  key={product.id}
                  onClick={() => onSelect(product)}
                  disabled={outOfStock}
                  style={{ opacity: outOfStock ? 0.5 : 1 }}
                >
                  <Card withBorder padding="sm" h="100%">
                    <Stack gap={4}>
                      <Text size="sm" fw={500} lineClamp={2}>
                        {product.name}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {product.sku}
                      </Text>
                      <Text size="sm" fw={700} c="teal">
                        {formatRupiah(product.price)}
                      </Text>
                      <Group gap={4}>
                        {product.pricingUnit !== "PER_ITEM" && (
                          <Badge size="xs" variant="light" color="gray">
                            {PRICING_UNIT_LABEL[product.pricingUnit]}
                          </Badge>
                        )}
                        {stock !== null && (
                          <Badge size="xs" variant="light" color={outOfStock ? "red" : "blue"}>
                            Stok {formatNumber(stock)}
                          </Badge>
                        )}
                      </Group>
                    </Stack>
                  </Card>
                </UnstyledButton>
              );
            })}
          </SimpleGrid>

          <StickyPagination
            page={page}
            setPage={setPage}
            listQuery={productQuery}
            showDetailText={false}
            compact
          />
        </>
      )}
    </Stack>
  );
}
