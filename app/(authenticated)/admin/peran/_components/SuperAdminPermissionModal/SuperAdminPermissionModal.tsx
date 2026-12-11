"use client";

import { Alert, Button, Group, Stack } from "@mantine/core";
import { modals } from "@mantine/modals";
import { IconLock } from "@tabler/icons-react";
import PermissionMatrix, {
  ALL_PERMISSION_KEYS,
} from "../../../../pengaturan/peran/_components/PermissionMatrix/PermissionMatrix";

const ALL_PERMISSIONS = new Set(ALL_PERMISSION_KEYS);

export default function SuperAdminPermissionModal() {
  return (
    <Stack>
      <Alert variant="light" color="violet" icon={<IconLock size={18} />}>
        Super Admin memegang semua akses pada seluruh usaha dan cabang, termasuk mengelola user. Peran
        ini bawaan sistem dan tidak dapat diubah.
      </Alert>
      <PermissionMatrix value={ALL_PERMISSIONS} onChange={() => {}} disabled />
      <Group justify="flex-end">
        <Button variant="default" onClick={() => modals.closeAll()}>
          Tutup
        </Button>
      </Group>
    </Stack>
  );
}
