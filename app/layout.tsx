import type { Metadata } from "next";
import { Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "JuraSpa — Handcrafted Wooden Spas from Poland",
  description:
    "Bespoke garden tubs, jacuzzis, and cold plunges built to order in Olkusz, Poland. Configure yours today.",
  openGraph: {
    title: "JuraSpa — Handcrafted Wooden Spas",
    description: "Custom wooden outdoor wellness — built in Poland, shipped across EU.",
    siteName: "JuraSpa",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${fraunces.variable} ${interTight.variable} scroll-smooth`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
