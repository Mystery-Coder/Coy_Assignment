import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import TabBar from "@/components/TabBar";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Coy — Discover",
  description: "Swipe-based profile discovery on Coy",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full antialiased">
        <main className="pb-16">{children}</main>
        <TabBar />
      </body>
    </html>
  );
}
