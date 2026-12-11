import "@mantine/dates/styles.css";

import { SessionProvider } from "next-auth/react";
import React from "react";
import NavLayout from "./_components/NavLayout/NavLayout";
import { auth } from "../_libs/auth";
import { ModalsProvider } from "@mantine/modals";
import { modalProviderProps } from "../_libs/modals";
import { WorkspaceStoreProvider } from "../_stores/workspace.store";

type Props = React.PropsWithChildren<{}>;

export default async function AuthenticatedLayout({ children }: Props) {
  const session = await auth();

  return (
    <SessionProvider session={session} refetchInterval={15 * 60}>
      <WorkspaceStoreProvider>
        <ModalsProvider {...modalProviderProps}>
          <NavLayout>{children}</NavLayout>
        </ModalsProvider>
      </WorkspaceStoreProvider>
    </SessionProvider>
  );
}
