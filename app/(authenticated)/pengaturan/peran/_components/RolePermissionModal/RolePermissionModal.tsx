"use client";

import { Button, Group, Stack } from "@mantine/core";
import { modals } from "@mantine/modals";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { useInvalidateQueries } from "../../../../../_hooks/query/use-invalidate-queries";
import { appQuery } from "../../../../../_queries";
import { showNotification } from "../../../../../_libs/notifications";
import { getErrorMessage } from "../../../../../_libs/api-error";
import { Role } from "../../../../../_types/tokoku/role.type";
import PermissionMatrix, {
  expandManagePermissions,
  fromPermissionKey,
  toPermissionKey,
} from "../PermissionMatrix/PermissionMatrix";

type Props = {
  item: Role;
};

export default function RolePermissionModal({ item }: Props) {
  const { data: session } = useSession();
  const invalidateQueries = useInvalidateQueries();
  const [saving, setSaving] = useState(false);

  const existingByKey = new Map(
    item.listPermission.map((p) => [toPermissionKey(p.resource, p.action), p.id]),
  );
  const [permissions, setPermissions] = useState<Set<string>>(() =>
    expandManagePermissions(existingByKey.keys()),
  );

  // Backend tidak punya endpoint bulk untuk izin, jadi perubahan dikirim satu per satu.
  const handleSave = async () => {
    const permissionApi = appQuery.tokoku.permission;
    const toCreate = [...permissions].filter((key) => !existingByKey.has(key));
    const toDelete = [...existingByKey].filter(([key]) => !permissions.has(key));

    setSaving(true);

    try {
      for (const [, id] of toDelete) {
        await permissionApi.delete(id, { session }).mutationFn();
      }

      for (const key of toCreate) {
        await permissionApi
          .post({ session })
          .mutationFn({ data: { roleId: item.id, ...fromPermissionKey(key) } });
      }

      showNotification({
        type: "success",
        options: { title: "Berhasil", message: `Izin peran ${item.name} berhasil disimpan` },
      });
      modals.closeAll();
    } catch (error) {
      showNotification({
        type: "error",
        options: { title: "Gagal menyimpan izin", message: getErrorMessage(error) },
      });
    } finally {
      await invalidateQueries({ service: "role", method: "list" });
      setSaving(false);
    }
  };

  return (
    <Stack>
      <PermissionMatrix value={permissions} onChange={setPermissions} disabled={saving} />
      <Group justify="flex-end">
        <Button variant="default" onClick={() => modals.closeAll()} disabled={saving}>
          Batal
        </Button>
        <Button onClick={handleSave} loading={saving}>
          Simpan
        </Button>
      </Group>
    </Stack>
  );
}
