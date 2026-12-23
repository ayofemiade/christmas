import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { publicEnv } from "@/config/public-env";
import "./globals.css";

// A book face with a little of the pen left in it. The file lives here, so nothing is asked of Google.
const book = localFont({
  src: "./fonts/alegreya-latin.woff2",
  weight: "400 900",
  variable: "--font-book",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
// The same face with its own italic, for letters. Never preloaded: only the letter pages ask for it.
const letter = localFont({
  src: [
    { path: "./fonts/alegreya-latin.woff2", style: "normal", weight: "400 900" },
    { path: "./fonts/alegreya-italic-latin.woff2", style: "italic", weight: "400 900" },
  ],
  variable: "--font-letter",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.NEXT_PUBLIC_SITE_URL),
  title: { default: "The Light We Leave On", template: "%s · The Light We Leave On" },
};
export const viewport: Viewport = { themeColor: "#1c1a38", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${book.variable} ${letter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
