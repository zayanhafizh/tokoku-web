import { Center, CenterProps, Loader } from "@mantine/core";
import React from "react";

type LoaderDotsProps = Omit<CenterProps, "children">;

const LoaderDots: React.FC<LoaderDotsProps> = ({ ...centerProps }) => {
  return (
    <Center {...centerProps}>
      <Loader type="dots" size="sm" />
    </Center>
  );
};

export default LoaderDots;
