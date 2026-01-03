import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import "./globals.css";
import AppWrapper from "@/components/appWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// SEO Final: Enhanced metadata for search indexing
export const metadata: Metadata = {
  title: "Brookstack Technologies | Software Engineering Nairobi",
  description: "Mastery in Java, React, Node.js, Go, and Python used for building resilient enterprise systems across Africa.",
  keywords: ["Software Engineering Nairobi", "Enterprise Systems Kenya", "Java", "React", "Node.js", "Go", "Python"],
  metadataBase: new URL('https://brookstack.com'),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* antialiased added for cleaner font rendering, font variables preserved */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AppRouterCacheProvider>
          <AppWrapper>
            {children}
          </AppWrapper>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}