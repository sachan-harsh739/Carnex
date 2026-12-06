/*
 * Layout for the whole Dealer section (everything under /dealer).
 *
 * It only sets the browser-tab title pattern ("Inventory · CARNEX Dealer").
 * The sidebar + top bar live one level down in (portal)/layout.jsx, because
 * the log in, join and verification pages don't show them.
 *
 * Note: there is no real login yet (frontend only). Later, this is the place
 * to check the dealer session and redirect logged-out visitors to /dealer/login.
 */

export const metadata = {
  title: { template: "%s · CARNEX Dealer", default: "CARNEX Dealer" },
};

export default function DealerLayout({ children }) {
  return children;
}
