import { DATA } from "@/data/resume";
import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Inter } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand" });

const title = `${DATA.name} · Bespoke software developer in Leeds`;

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title,
  description: DATA.description,
  alternates: { canonical: "/" },
  authors: [{ name: DATA.name, url: DATA.url }],
  creator: DATA.name,
  openGraph: {
    title,
    description: DATA.description,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_GB",
    type: "profile",
    firstName: "Nathan",
    lastName: "Powell",
  },
  twitter: { title, description: DATA.description, card: "summary_large_image", creator: "@Natpow7471" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport: Viewport = { themeColor: "#f6efe4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${serif.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
