"use client";

import { useMantineTheme } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import React from "react";

type ContextValue = {
  largerThanXs: boolean | undefined;
  largerThanSm: boolean | undefined;
  largerThanMd: boolean | undefined;
  largerThanLg: boolean | undefined;
  largerThanXl: boolean | undefined;
  smallerThanXs: boolean | undefined;
  smallerThanSm: boolean | undefined;
  smallerThanMd: boolean | undefined;
  smallerThanLg: boolean | undefined;
  smallerThanXl: boolean | undefined;
  isXs: boolean | undefined;
  isSm: boolean | undefined;
  isMd: boolean | undefined;
  isLg: boolean | undefined;
  isXl: boolean | undefined;
  installed: boolean | undefined;
};

type Props = React.PropsWithChildren<{ initialValue?: boolean }>;

export const BreakpointContext = React.createContext<ContextValue>({
  largerThanXs: false,
  largerThanSm: false,
  largerThanMd: false,
  largerThanLg: false,
  largerThanXl: false,
  smallerThanXs: false,
  smallerThanSm: false,
  smallerThanMd: false,
  smallerThanLg: false,
  smallerThanXl: false,
  isXs: false,
  isSm: false,
  isMd: false,
  isLg: false,
  isXl: false,
  installed: false,
});

const BreakpointProvider: React.FC<Props> = (props) => {
  const theme = useMantineTheme();

  const largerThanXs = useMediaQuery(
    `(min-width: ${theme.breakpoints.xs})`,
    props.initialValue,
  );

  const largerThanSm = useMediaQuery(
    `(min-width: ${theme.breakpoints.sm})`,
    props.initialValue,
  );

  const largerThanMd = useMediaQuery(
    `(min-width: ${theme.breakpoints.md})`,
    props.initialValue,
  );

  const largerThanLg = useMediaQuery(
    `(min-width: ${theme.breakpoints.lg})`,
    props.initialValue,
  );

  const largerThanXl = useMediaQuery(
    `(min-width: ${theme.breakpoints.xl})`,
    props.initialValue,
  );

  const smallerThanXs = useMediaQuery(
    `(max-width: ${theme.breakpoints.xs})`,
    props.initialValue,
  );

  const smallerThanSm = useMediaQuery(
    `(max-width: ${theme.breakpoints.sm})`,
    props.initialValue,
  );

  const smallerThanMd = useMediaQuery(
    `(max-width: ${theme.breakpoints.md})`,
    props.initialValue,
  );

  const smallerThanLg = useMediaQuery(
    `(max-width: ${theme.breakpoints.lg})`,
    props.initialValue,
  );

  const smallerThanXl = useMediaQuery(
    `(max-width: ${theme.breakpoints.xl})`,
    props.initialValue,
  );

  const isXs = useMediaQuery(
    `(max-width: ${theme.breakpoints.sm})`,
    props.initialValue,
  );

  const isSm = useMediaQuery(
    `(min-width: ${theme.breakpoints.sm}) and (max-width: ${theme.breakpoints.md})`,
    props.initialValue,
  );

  const isMd = useMediaQuery(
    `(min-width: ${theme.breakpoints.md}) and (max-width: ${theme.breakpoints.lg})`,
    props.initialValue,
  );

  const isLg = useMediaQuery(
    `(min-width: ${theme.breakpoints.lg}) and (max-width: ${theme.breakpoints.xl})`,
    props.initialValue,
  );

  const isXl = useMediaQuery(
    `(min-width: ${theme.breakpoints.xl})`,
    props.initialValue,
  );

  return (
    <BreakpointContext.Provider
      value={{
        largerThanXs,
        largerThanSm,
        largerThanMd,
        largerThanLg,
        largerThanXl,
        smallerThanXs,
        smallerThanSm,
        smallerThanMd,
        smallerThanLg,
        smallerThanXl,
        isXs,
        isSm,
        isMd,
        isLg,
        isXl,
        installed: true,
      }}
    >
      {props.children}
    </BreakpointContext.Provider>
  );
};

export default BreakpointProvider;
