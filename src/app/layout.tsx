import type { Metadata } from "next";
import { IBM_Plex_Mono, Syne, Sora } from "next/font/google";

import "./globals.css";

const headingFont = Syne({
  variable: "--font-heading",
  subsets: ["latin"],
});

const bodyFont = Sora({
  variable: "--font-body",
  subsets: ["latin"],
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "CodeForge | Write Your First 10,000 Lines",
  description:
    "Practice-first code learning across C++, Python, JavaScript, TypeScript, Go, and Rust with AI-guided exercises.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} h-full`}
    >
      <body className="min-h-full font-[family:var(--font-body)] antialiased">
        {children}
      </body>
    </html>
  );
}
