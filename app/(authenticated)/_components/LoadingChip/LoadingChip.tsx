import { Card, Center, CenterProps, Group, Loader, Text } from "@mantine/core";
import React from "react";
import classes from "./LoadingChip.module.css";

type LoadingChipProps = {
  label?: string;
} & Omit<CenterProps, "children">;

const LoadingChip: React.FC<LoadingChipProps> = ({
  label = "Memuat",
  ...others
}) => {
  return (
    <Center {...others}>
      <Card
        pos="sticky"
        bottom={80}
        mx="auto"
        withBorder
        radius={"xl"}
        px={"xs"}
        py={4}
        className={classes.wrapper}
      >
        <Group align={"center"} gap="xs">
          <Loader type="dots" size="sm" />
          <Text size={"xs"}>{label}</Text>
        </Group>
      </Card>
    </Center>
  );
};

export default LoadingChip;
