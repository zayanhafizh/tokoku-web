"use client";

import { Group, Select, Stack } from "@mantine/core";
import { IconBuildingStore, IconBuildingWarehouse } from "@tabler/icons-react";
import { useWorkspace } from "../../../_hooks/use-workspace";

type Props = {
  vertical?: boolean;
};

export default function WorkspaceSwitcher({ vertical }: Props) {
  const { businesses, stores, activeBusiness, activeStore, setBusinessId, setStoreId } =
    useWorkspace();

  if (businesses.length === 0) return null;

  const width = vertical ? "100%" : 180;

  const selects = (
    <>
      <Select
        aria-label="Usaha aktif"
        size="xs"
        w={width}
        leftSection={<IconBuildingWarehouse size={14} />}
        data={businesses.map((business) => ({ value: business.id, label: business.name }))}
        value={activeBusiness?.id ?? null}
        onChange={(value) => setBusinessId(value)}
        allowDeselect={false}
        comboboxProps={{ withinPortal: true }}
      />
      <Select
        aria-label="Cabang aktif"
        size="xs"
        w={width}
        placeholder="Pilih cabang"
        leftSection={<IconBuildingStore size={14} />}
        data={stores.map((store) => ({
          value: store.id,
          label: store.isActive ? store.name : `${store.name} (nonaktif)`,
          disabled: !store.isActive,
        }))}
        value={activeStore?.id ?? null}
        onChange={(value) => setStoreId(value)}
        allowDeselect={false}
        nothingFoundMessage="Belum ada cabang"
      />
    </>
  );

  if (vertical) return <Stack gap="xs">{selects}</Stack>;

  return (
    <Group gap="xs" wrap="nowrap" visibleFrom="sm">
      {selects}
    </Group>
  );
}
