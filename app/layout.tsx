import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { PageTransition } from "@/components/layout/PageTransition";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Signature Scent | Find Your Signature Perfume",
  description:
    "Discover the fragrance that feels like you. A short, thoughtful quiz reveals your scent profile and three perfumes chosen for how you want to feel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-sans min-h-screen">
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
