/*
 * Helper for the read-only buyer chats in the Dealer directory.
 * Uses the same contact-detail filter as the customer and dealer chats.
 */

import { scanText } from "@/app/components/after-login/chat/chatFilter";

/** Which kinds of contact details a chat's dealer messages contain, e.g. ["Phone number"]. */
export function chatKinds(chat) {
  const k = new Set();
  chat.msgs.forEach((m) => {
    if (m.w === "Dealer") scanText(m.t, false).kinds.forEach((x) => k.add(x));
  });
  return [...k];
}
