/*
 * Support ticket (design screen C9) — one ticket: offer vs invoice,
 * conversation with CARNEX support and the dealer, and its status.
 * URL: /support/ticket (with an API this would become /support/ticket/[id]).
 */

import { PageShell } from "@/app/components/after-login/ui";
import { TicketThread } from "@/app/components/after-login/support/TicketThread";

export const metadata = { title: "Ticket TK-3381" };

export default function TicketPage() {
  return (
    <PageShell bg="slate" gap={24}>
      <TicketThread />
    </PageShell>
  );
}
