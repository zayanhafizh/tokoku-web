import { Group, Pagination, Stack, Text, Tooltip } from "@mantine/core";
import {
  DefinedQueryObserverResult,
  QueryObserverLoadingErrorResult,
  UseQueryResult,
} from "@tanstack/react-query";
import { PaginatedResponse } from "../../../_types/response.type";
import LoadingChip from "../LoadingChip/LoadingChip";
import clasess from "./StickyPagination.module.css";
import React from "react";

type Props = {
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  listQuery:
    | DefinedQueryObserverResult<PaginatedResponse<any>, unknown>
    | QueryObserverLoadingErrorResult<PaginatedResponse<any>, unknown>
    | UseQueryResult<PaginatedResponse<any>, unknown>;
  rightSection?: React.ReactNode;
  leftSection?: React.ReactNode;
  position?: "left" | "right";
  showDetailText?: boolean;
  compact?: boolean;
};

const StickyPagination: React.FC<Props> = ({
  listQuery,
  page,
  setPage,
  rightSection,
  leftSection,
  position,
  showDetailText,
  compact,
}) => {
  if (listQuery.isLoading || !listQuery.data) {
    return (
      <Stack
        align="center"
        style={{
          zIndex: 100,
        }}
      >
        <LoadingChip />
      </Stack>
    );
  }

  const isJustOnePage = listQuery.data.pageMeta.totalPageCount === 1;

  return (
    <React.Fragment>
      <Stack
        pos="sticky"
        bottom="var(--sticky-pagination-offset, 0px)"
        align="center"
        mx={-16}
        style={{
          zIndex: 50,
        }}
      >
        {listQuery.isPlaceholderData && <LoadingChip />}

        {listQuery.data?.pageMeta.totalResultCount !== 0 && (
          <Group py="sm" px={16} className={clasess.wrapper} w={"100%"}>
            <Group
              justify="space-between"
              align="center"
              w="100%"
              wrap="nowrap"
            >
              {leftSection}

              <Group
                justify={
                  showDetailText !== false
                    ? "space-between"
                    : position === "right"
                      ? "flex-end"
                      : "flex-start"
                }
                align="center"
                w={
                  showDetailText !== false && !rightSection && !leftSection
                    ? "100%"
                    : position === "right" && !rightSection && !leftSection
                      ? "100%"
                      : "auto"
                }
              >
                {isJustOnePage ? (
                  <Text></Text>
                ) : (
                  <Pagination
                    value={page}
                    onChange={(page) => {
                      setPage(page);
                    }}
                    total={listQuery.data?.pageMeta.totalPageCount || 0}
                    disabled={listQuery.isPlaceholderData}
                    size={compact ? "sm" : undefined}
                    style={{
                      order: position === "left" ? 1 : 2,
                    }}
                  />
                )}

                {showDetailText !== false && (
                  <Stack
                    gap={0}
                    style={{
                      order: position === "left" ? 2 : 1,
                    }}
                  >
                    <Tooltip
                      label={
                        <Text size="xs" fs="italic">
                          Terdapat {listQuery.data?.pageMeta.totalResultCount}{" "}
                          baris data
                        </Text>
                      }
                    >
                      <Text size="sm">
                        Halaman {listQuery.data?.pageMeta.page} dari{" "}
                        {listQuery.data?.pageMeta.totalPageCount}
                      </Text>
                    </Tooltip>
                  </Stack>
                )}
              </Group>

              {rightSection}
            </Group>
          </Group>
        )}
      </Stack>
    </React.Fragment>
  );
};

export default StickyPagination;
