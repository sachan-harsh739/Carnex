/*
 * /admin/bookings — Bookings, payments & refunds (A5).
 */

import { BookingsView } from "@/app/components/admin/bookings/BookingsView";

export const metadata = { title: "Bookings & refunds" };

export default function AdminBookingsPage() {
  return <BookingsView />;
}
