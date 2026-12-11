import "@mantine/core/styles.css";
import "@mantine/nprogress/styles.css";
import "@mantine/notifications/styles.css";

import "dayjs/locale/id";
import { DatesProvider } from "@mantine/dates";

import { ColorSchemeScript, mantineHtmlProps, MantineProvider } from "@mantine/core";
import { Metadata } from "next";
import React, { Suspense } from "react";
import DayjsProvider from "./_providers/DayjsProvider/DayjsProvider";
import ReactQueryProvider from "./_providers/ReactQueryProvider/ReactQueryProvider";
import BreakpointProvider from "./_providers/BreakpointProvider/BreakpointProvider";
import QueriesProvider from "./_providers/QueriesProvider/QueriesProvider";
import RouterTransition from "./_components/RouterTransition/RouterTransition";
import { Notifications } from "@mantine/notifications";
import { theme } from "./_libs/theme";
import notificationClasses from "./_css/notifications.module.css";

export const metadata: Metadata = {
  title: {
    template: "%s • Tokoku",
    default: "Tokoku, aplikasi kasir multi-usaha",
  },
  description: "Kelola penjualan, stok, dan booking untuk banyak usaha dan cabang dalam satu aplikasi.",
};

type Props = React.PropsWithChildren<{}>;

export default function RootLayout({ children }: Props) {
  return (
    <html lang="id" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="auto" />
      </head>

      <body>
        <ReactQueryProvider>
          <QueriesProvider>
            <DayjsProvider>
              <DatesProvider settings={{ locale: "id" }}>
                <MantineProvider defaultColorScheme="auto" theme={theme}>
                  <Notifications
                    classNames={{ root: notificationClasses.root }}
                    limit={5}
                    zIndex={1000000}
                  />
                  <BreakpointProvider>
                    <Suspense>
                      <RouterTransition />
                    </Suspense>
                    {children}
                  </BreakpointProvider>
                </MantineProvider>
              </DatesProvider>
            </DayjsProvider>
          </QueriesProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
