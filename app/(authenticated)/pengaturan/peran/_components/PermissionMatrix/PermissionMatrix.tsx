"use client";

import { Checkbox, ScrollArea, Stack, Table, Text } from "@mantine/core";
import { PermissionAction, PermissionResource } from "../../../../../_types/tokoku/enum.type";
import {
  PERMISSION_ACTION_LABEL,
  PERMISSION_RESOURCE_LABEL,
} from "../../../../../_constants/enum-label.constant";

export const PERMISSION_RESOURCES = Object.keys(PERMISSION_RESOURCE_LABEL) as PermissionResource[];
export const PERMISSION_ACTIONS: PermissionAction[] = ["CREATE", "READ", "UPDATE", "DELETE"];

export function toPermissionKey(resource: PermissionResource, action: PermissionAction) {
  return `${resource}:${action}`;
}

export function fromPermissionKey(key: string) {
  const [resource, action] = key.split(":");

  return { resource: resource as PermissionResource, action: action as PermissionAction };
}

export function expandManagePermissions(keys: Iterable<string>) {
  const expanded = new Set<string>();

  for (const key of keys) {
    const { resource, action } = fromPermissionKey(key);

    if (action === "MANAGE") {
      for (const specificAction of PERMISSION_ACTIONS) expanded.add(toPermissionKey(resource, specificAction));
    } else {
      expanded.add(key);
    }
  }

  return expanded;
}

type Props = {
  value: Set<string>;
  onChange: (value: Set<string>) => void;
  disabled?: boolean;
};

export const ALL_PERMISSION_KEYS = PERMISSION_RESOURCES.flatMap((resource) =>
  PERMISSION_ACTIONS.map((action) => toPermissionKey(resource, action)),
);

const rowKeys = (resource: PermissionResource) =>
  PERMISSION_ACTIONS.map((action) => toPermissionKey(resource, action));

const columnKeys = (action: PermissionAction) =>
  PERMISSION_RESOURCES.map((resource) => toPermissionKey(resource, action));

export default function PermissionMatrix({ value, onChange, disabled }: Props) {
  const toggleMany = (keys: string[], checked: boolean) => {
    const next = new Set(value);

    for (const key of keys) {
      if (checked) next.add(key);
      else next.delete(key);
    }

    onChange(next);
  };

  const selectionState = (keys: string[]) => {
    const selectedCount = keys.filter((key) => value.has(key)).length;

    return {
      checked: selectedCount === keys.length,
      indeterminate: selectedCount > 0 && selectedCount < keys.length,
    };
  };

  const allState = selectionState(ALL_PERMISSION_KEYS);

  return (
    <ScrollArea h={420} type="auto">
      <Table striped highlightOnHover stickyHeader withTableBorder>
        <Table.Thead>
          <Table.Tr>
            <Table.Th w={40}>
              <Checkbox
                aria-label="Pilih semua izin"
                {...allState}
                disabled={disabled}
                onChange={() => toggleMany(ALL_PERMISSION_KEYS, !allState.checked)}
              />
            </Table.Th>
            <Table.Th>Data</Table.Th>
            {PERMISSION_ACTIONS.map((action) => {
              const keys = columnKeys(action);
              const state = selectionState(keys);

              return (
                <Table.Th key={action} ta="center">
                  <Stack gap={6} align="center">
                    <Text size="xs" fw={600}>
                      {PERMISSION_ACTION_LABEL[action]}
                    </Text>
                    <Checkbox
                      size="xs"
                      aria-label={`Pilih semua ${PERMISSION_ACTION_LABEL[action]}`}
                      {...state}
                      disabled={disabled}
                      onChange={() => toggleMany(keys, !state.checked)}
                    />
                  </Stack>
                </Table.Th>
              );
            })}
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {PERMISSION_RESOURCES.map((resource) => {
            const keys = rowKeys(resource);
            const state = selectionState(keys);

            return (
              <Table.Tr key={resource}>
                <Table.Td>
                  <Checkbox
                    aria-label={`Pilih semua izin ${PERMISSION_RESOURCE_LABEL[resource]}`}
                    {...state}
                    disabled={disabled}
                    onChange={() => toggleMany(keys, !state.checked)}
                  />
                </Table.Td>
                <Table.Td>
                  <Text size="sm">{PERMISSION_RESOURCE_LABEL[resource]}</Text>
                </Table.Td>
                {PERMISSION_ACTIONS.map((action) => {
                  const key = toPermissionKey(resource, action);

                  return (
                    <Table.Td key={action}>
                      <Checkbox
                        mx="auto"
                        w="fit-content"
                        aria-label={`${PERMISSION_ACTION_LABEL[action]} ${PERMISSION_RESOURCE_LABEL[resource]}`}
                        checked={value.has(key)}
                        disabled={disabled}
                        onChange={(e) => toggleMany([key], e.currentTarget.checked)}
                      />
                    </Table.Td>
                  );
                })}
              </Table.Tr>
            );
          })}
        </Table.Tbody>
      </Table>
    </ScrollArea>
  );
}
