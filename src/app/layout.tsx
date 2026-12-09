import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import { Caveat, Fraunces, Inter } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand" });

const title = `${DATA.name} · Software for businesses I actually understand`;

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title,
  description: DATA.description,
  openGraph: {
    title,
    description: DATA.description,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_GB",
    type: "website",
  },
  twitter: { title, card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${serif.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
