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
  metadataBase: new URL("https://baablabs.com"),
  title: {
    default: "BaaB Labs — the best Next.js coding model under 10B parameters",
    template: "%s · BaaB Labs",
  },
  description:
    "BaaB Labs ships BaaB Next 1B — the top-ranked Next.js coding model under 10B parameters on NextBench v0.2 (84.2%), and the open benchmark we built to measure exactly that. Open weights. Self-hostable. MIT-licensed benchmark.",
  keywords: [
    "BaaB Labs",
    "BaaB Next",
    "NextBench",
    "Next.js code model",
    "Next.js benchmark",
    "code completion",
    "code generation benchmark",
    "specialist language model",
    "small language model",
    "open benchmark",
    "1B coding model",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://baablabs.com",
    siteName: "BaaB Labs",
    title: "BaaB Labs — the best sub-10B Next.js coding model",
    description:
      "BaaB Next 1B: 84.2% on NextBench v0.2, top of the sub-10B leaderboard. Open weights, open benchmark, runs on commodity hardware.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BaaB Labs — the best sub-10B Next.js coding model",
    description:
      "BaaB Next 1B leads every Next.js coding model under 10B parameters on NextBench v0.2. Open weights. Open benchmark.",
  },
  robots: {
    index: true,
    follow: true,
  },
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
    >
      <body className="min-h-full flex flex-col bg-bg text-foreground">
        {children}
      </body>
    </html>
  );
}
