"use client";

import { NavigationProgress, nprogress } from "@mantine/nprogress";
import { usePathname, useSearchParams } from "next/navigation";
import React from "react";

const RouterTransition: React.FC = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  React.useEffect(() => {
    setTimeout(() => nprogress.complete(), 500);

    return () => {
      nprogress.start();
    };
  }, [pathname, searchParams]);

  return <NavigationProgress />;
};

export default RouterTransition;
