"use client";

import {
  Button,
  Checkbox,
  Group,
  Pagination,
  ScrollArea,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { modals } from "@mantine/modals";
import { IconSearch } from "@tabler/icons-react";
import { keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import LoaderDots from "@/app/_components/LoaderDots/LoaderDots";
import NoData from "@/app/_components/NoData/NoData";
import ToggleButtonGroup from "@/app/_components/ToggleButtonGroup/ToggleButtonGroup";
import { useCustomMutation } from "../../../../../_hooks/query/use-custom-mutation";
import { useInvalidateQueries } from "../../../../../_hooks/query/use-invalidate-queries";
import { useListQuery } from "../../../../../_hooks/query/use-list-query";
import { runMutation } from "../../../../../_libs/mutation";
import { Category } from "../../../../../_types/tokoku/category.type";
import { Product } from "../../../../../_types/tokoku/product.type";

type Props = {
  item: Category;
};

export default function CategoryProductModal({ item }: Props) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [scope, setScope] = useState<"ALL" | "IN_CATEGORY">("ALL");
  const [debouncedSearch] = useDebouncedValue(search, 400);
  const [pendingChanges, setPendingChanges] = useState<Record<string, boolean>>({});

  const listQuery = useListQuery(
    {
      service: "product",
      filter: {
        page,
        perPage: 20,
        businessId: item.businessId,
        ...(scope === "IN_CATEGORY" ? { categoryId: item.id } : {}),
        ...(debouncedSearch ? { name: { contains: debouncedSearch, mode: "insensitive" } } : {}),
      },
    },
    { placeholderData: keepPreviousData },
  );

  const mutation = useCustomMutation("PATCH", `${item.id}/product`, { service: "category" }, {}, [
    { service: "category", method: "list" },
  ]);
  const invalidateQueries = useInvalidateQueries();

  const products = listQuery.data?.data ?? [];
  const totalPage = listQuery.data?.pageMeta.totalPageCount ?? 0;
  const changedIds = Object.keys(pendingChanges);

  const isInCategory = (product: Product) => product.categoryId === item.id;
  const isChecked = (product: Product) => pendingChanges[product.id] ?? isInCategory(product);

  const toggle = (product: Product, checked: boolean) => {
    setPendingChanges((current) => {
      const next = { ...current };
      if (checked === isInCategory(product)) delete next[product.id];
      else next[product.id] = checked;
      return next;
    });
  };

  const describe = (product: Product) => {
    if (product.category && !isInCategory(product) && isChecked(product))
      return `${product.sku} • pindah dari ${product.category.name}`;

    return `${product.sku} • ${product.category?.name ?? "Tanpa kategori"}`;
  };

  const handleSave = async () => {
    const success = await runMutation({
      data: {
        addProductIds: changedIds.filter((id) => pendingChanges[id]),
        removeProductIds: changedIds.filter((id) => !pendingChanges[id]),
      },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `Produk di kategori ${item.name} berhasil diperbarui`,
      }),
      notifOnError: { title: "Gagal memperbarui produk kategori" },
    });

    if (!success) return;

    await invalidateQueries({ service: "product", method: "list" });
    modals.closeAll();
  };

  return (
    <Stack>
      <Text size="sm" c="dimmed">
        Centang produk yang masuk ke kategori {item.name}. Produk dari kategori lain akan dipindahkan ke sini.
      </Text>

      <Group gap="sm" wrap="nowrap">
        <TextInput
          placeholder="Cari nama produk..."
          leftSection={<IconSearch size={16} />}
          value={search}
          onChange={(e) => {
            setSearch(e.currentTarget.value);
            setPage(1);
          }}
          style={{ flex: 1 }}
        />
        <ToggleButtonGroup
          data={[
            { value: "ALL", label: "Semua" },
            { value: "IN_CATEGORY", label: "Di kategori ini" },
          ]}
          value={scope}
          onChange={(value) => {
            setScope(value);
            setPage(1);
          }}
        />
      </Group>

      {listQuery.isLoading && <LoaderDots py="xl" />}

      {!listQuery.isLoading && products.length === 0 && (
        <NoData
          message="Tidak ada produk"
          description={debouncedSearch ? `Tidak ada hasil untuk "${debouncedSearch}"` : undefined}
          wrapperProps={{ py: "xl" }}
        />
      )}

      {products.length > 0 && (
        <ScrollArea.Autosize mah={360} type="auto">
          <Stack gap="sm" opacity={listQuery.isPlaceholderData ? 0.6 : 1}>
            {products.map((product) => (
              <Checkbox
                key={product.id}
                label={product.name}
                description={describe(product)}
                checked={isChecked(product)}
                onChange={(e) => toggle(product, e.currentTarget.checked)}
              />
            ))}
          </Stack>
        </ScrollArea.Autosize>
      )}

      {totalPage > 1 && (
        <Group justify="center">
          <Pagination
            size="sm"
            value={page}
            onChange={setPage}
            total={totalPage}
            disabled={listQuery.isPlaceholderData}
          />
        </Group>
      )}

      <Group justify="space-between">
        <Text size="sm" c="dimmed">
          {changedIds.length > 0 ? `${changedIds.length} perubahan belum disimpan` : "Belum ada perubahan"}
        </Text>
        <Group gap="xs">
          <Button variant="default" onClick={() => modals.closeAll()}>
            Batal
          </Button>
          <Button onClick={handleSave} loading={mutation.isPending} disabled={changedIds.length === 0}>
            Simpan
          </Button>
        </Group>
      </Group>
    </Stack>
  );
}
