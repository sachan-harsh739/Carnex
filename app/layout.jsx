import { Inter, Space_Grotesk } from "next/font/google";
import { AppProviders } from "./components/AppProviders";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
});

export const metadata = {
  title: "CARNEX – Dekho Sab, Chuno Best",
  description:
    "Verified dealers compete every month to offer the lowest on-road price. See the best offers instantly — free for buyers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
