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

// SEO Final: Premier Africa & LinkedIn Optimized Metadata (No Images Version)
export const metadata: Metadata = {
  title: "Brookstack Technologies | Africa's Premier Software Engineering Firm",
  description: "The elite choice for enterprise digital transformation in Africa. We architect & engineer resilient enterprise systems and scalable digital products that power business growth across Africa.",
  keywords: [
    "Best software engineering firm Nairobi",
    "Best software engineering firm Kenya",
    "Best software engineering firm Africa",
    "Enterprise software development Kenya",
    "Top software companies in Africa",
    "Digital transformation consultants Nairobi",
    "Custom enterprise solutions Kenya",
    "Expert Java and Python developers Nairobi",
    "Scalable system architecture Africa",
    "Software technology company Nairobi"
  ],
  metadataBase: new URL('https://brookstack.com'),

  // Social Media Optimization (OpenGraph) - Configured for LinkedIn
  openGraph: {
    title: "Brookstack Technologies | Africa's Premier Software Engineering Firm",
    description: "Expert enterprise software engineering and digital transformation. Building Africa's most resilient digital platforms.",
    url: 'https://brookstack.com',
    siteName: 'Brookstack Technologies',
    locale: 'en_US',
    type: 'website',
  },

  // Twitter/X Metadata
  twitter: {
    card: 'summary', // Changed to 'summary' since we aren't using a large image yet
    title: "Brookstack Technologies | Africa's Premier Software Engineering Firm",
    description: "The elite choice for enterprise digital transformation in Africa.",
  },

  // Search Engine Bot Instructions
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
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