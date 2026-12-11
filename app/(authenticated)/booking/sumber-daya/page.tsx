import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import BookingResourceList from "./_components/BookingResourceList/BookingResourceList";

export const metadata: Metadata = { title: "Sumber Daya Booking" };

export default function BookingResourcePage() {
  return (
    <Container>
      <Stack>
        <BookingResourceList />
      </Stack>
    </Container>
  );
}
