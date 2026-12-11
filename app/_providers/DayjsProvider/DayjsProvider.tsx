"use client";

import dayjs from "dayjs";
import "dayjs/locale/id";
import React from "react";

type Props = React.PropsWithChildren<{}>;

export const DayjsContext = React.createContext<{
  instance: typeof dayjs | null;
}>({ instance: null });

const dayjsInstance = dayjs;

export default function DayjsProvider({ children }: Props) {
  dayjsInstance.locale("id");

  return (
    <DayjsContext.Provider value={{ instance: dayjsInstance }}>
      {children}
    </DayjsContext.Provider>
  );
}
