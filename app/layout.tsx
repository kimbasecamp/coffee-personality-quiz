import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const centuryGothic = {
  variable: "--font-century-gothic",
};

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Coffee Personality Quiz | Basecamp Coffee",
  description: "Discover your coffee identity and get personalized recommendations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ fontFamily: 'Century Gothic, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif' }}
    >
      <body className="min-h-full flex flex-col bg-gradient-to-br from-[#F5EFE7] to-[#FAF6F1] text-[#5C3D2E]" style={{ fontFamily: 'Century Gothic, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif' }}>{children}</body>
    </html>
  );
}
