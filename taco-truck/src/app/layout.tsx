import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "South Central Taco Surf",
  description:
    "South Central LA's taco truck dishing up Mexican classics with Aussie flair, fresh off the curb and ready to ride.",
  openGraph: {
    title: "South Central Taco Surf",
    description:
      "South Central LA's taco truck dishing up Mexican classics with Aussie flair, fresh off the curb and ready to ride.",
  },
  twitter: {
    card: "summary_large_image",
    title: "South Central Taco Surf",
    description:
      "South Central LA's taco truck blending street tacos with Down Under vibes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
