import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import { auth } from "../../../_libs/auth";
import { appQuery } from "../../../_queries";
import BusinessList from "./_components/BusinessList/BusinessList";

export const metadata: Metadata = { title: "Usaha" };

export default async function BusinessPage() {
  const session = await auth();
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery(
    appQuery.tokoku.business.list({ session, filter: { page: 1, perPage: 20 } }),
  );

  return (
    <Container>
      <Stack>
        <HydrationBoundary state={dehydrate(queryClient)}>
          <BusinessList />
        </HydrationBoundary>
      </Stack>
    </Container>
  );
}
