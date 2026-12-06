/*
 * Sample notifications (design: Notifications screen).
 *
 * `icon` picks the coloured square icon, `to` names the page the
 * notification opens (turned into a URL by the page with the AL routes).
 * API-ready: GET /api/notifications?page=1&limit=10 could return this shape,
 * plus `total` for the pagination ("Showing 1–10 of 64").
 */

export const NOTIFICATIONS_TOTAL = 64;

export const NOTIFICATIONS = [
  { id: "n1", group: "TODAY", icon: "chat", title: "Dealer replied on TK-3381", text: "A corrected invoice without the handling line is on its way.", time: "6:31 PM", unread: true, to: "ticket" },
  { id: "n2", group: "TODAY", icon: "truck", title: "Documents needed · BK-10392", text: "Upload your address proof so the dealer can start registration.", time: "11:12 AM", unread: true, to: "tracking" },
  { id: "n3", group: "TODAY", icon: "compare", title: "Price drop on a car in your wishlist", text: "Venue S(O) · a dealer lowered its offer by ₹6,500 · new special offer added.", time: "9:40 AM", unread: true, to: "wishlist" },
  { id: "n4", group: "EARLIER", icon: "truck", title: "Car allocated · VIN ending 4F21", text: "Your allocation letter with photos from 5 angles is ready.", time: "15 Nov", to: "allocationLetter" },
  { id: "n5", group: "EARLIER", icon: "check", title: "Payment received · ₹25,000 held by CARNEX", text: "Creta SX(O) · free cancellation until 15 Nov, 11:40 AM · invoice sent to your email", time: "14 Nov", to: "tracking" },
  { id: "n6", group: "EARLIER", icon: "card", title: "Your car is in stock · pay to book", text: "The dealer confirmed Creta SX(O) Atlas White is reserved. Pay the ₹25,000 booking amount within 48 hours.", time: "13 Nov", to: "tracking" },
  { id: "n7", group: "EARLIER", icon: "clock", title: "Offer chosen · stock check started", text: "Dealer HiXXXXXR will confirm stock within 24 hours. You’ll pay only after that.", time: "13 Nov", to: "booking" },
];
