/* /dealer/bookings — Buyer bookings (D1): stock checks, tracking, allocation letters & chats. */

import { BookingsView } from "@/app/components/dealer/bookings/BookingsView";

export const metadata = { title: "Buyer bookings" };

export default function BookingsPage() {
  return <BookingsView />;
}
