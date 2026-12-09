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

const BASE_ADDRESS =
  process.env.NEXT_PUBLIC_BASE_ADDRESS ?? "https://www.marissavarzeas.com";

export const metadata: Metadata = {
  title: "Marissa Varzeas | Official Links & Contact",
  description:
    "Connect with Marissa Varzeas on Instagram, TikTok, and find business inquiry information.",
  keywords: [
    "Marissa Varzeas",
    "Marissa Varzeas TikTok",
    "Jonas Brothers concert viral",
    "Marissa lifestyle creator",
    "Marissa Varzeas contact",
  ],
  authors: [{ name: "Marissa Varzeas" }],
  alternates: {
    canonical: BASE_ADDRESS,
  },

  openGraph: {
    title: "Marissa Varzeas | Official Links & Contact",
    description:
      "Connect with Marissa Varzeas on Instagram, TikTok, and find business inquiry information.",
    url: BASE_ADDRESS,
    siteName: "Marissa Varzeas",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: BASE_ADDRESS,
        width: 1200,
        height: 630,
        alt: "Marissa Varzeas Official Links",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Marissa Varzeas | Official Links",
    description:
      "Official social profiles and partnership inquiries for Marissa Varzeas.",
    images: [BASE_ADDRESS],
  },

  // Search indexing behavior
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
