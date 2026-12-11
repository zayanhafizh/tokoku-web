import { Metadata } from "next";
import { Container, Stack } from "@mantine/core";
import BookingList from "./_components/BookingList/BookingList";

export const metadata: Metadata = { title: "Jadwal Booking" };

export default function BookingPage() {
  return (
    <Container size="lg">
      <Stack>
        <BookingList />
      </Stack>
    </Container>
  );
}
