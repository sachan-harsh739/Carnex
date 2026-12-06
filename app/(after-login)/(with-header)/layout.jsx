/*
 * Layout for After Login pages that show the navy CARNEX header.
 *
 * "(with-header)" is another route group (not part of the URL). Every page
 * inside it gets the AppHeader on top. The email previews in
 * app/(after-login)/emails live outside this folder, because an email
 * doesn't have the website header.
 *
 * `flex min-h-screen flex-col` lets each page's background stretch to the
 * bottom of the screen even when the content is short.
 */

import { AppHeader } from "@/app/components/after-login/AppHeader";

export default function WithHeaderLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      {children}
    </div>
  );
}
