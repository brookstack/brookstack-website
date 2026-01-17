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

export const metadata: Metadata = {
  title: "Brookstack Technologies | Africa's Premier Software Engineering Firm",
  description: "The elite choice for enterprise digital transformation in Africa. We architect & engineer resilient enterprise systems and scalable digital products.",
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
  
  // THIS SECTION DEFINES THE ICON IN YOUR SCREENSHOT
  icons: {
    icon: [
      { url: '/images/logos/favicon.png' }, // This should be your square stack icon
      { url: '/images/logos/favicon.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/logos/favicon.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/images/logos/favicon.png' }, // For iOS home screens
    ],
  },

  openGraph: {
    title: "Brookstack Technologies | Africa's Premier Software Engineering Firm",
    description: "Expert enterprise software engineering. Building Africa's most resilient digital platforms.",
    url: 'https://brookstack.com',
    siteName: 'Brookstack Technologies',
    images: [
      {
        url: '/images/logos/BrookStack2-01.png', 
        width: 1200,
        height: 630,
        alt: 'Brookstack Technologies Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: "Brookstack Technologies",
    description: "Africa's Premier Software Engineering Firm",
    images: ['/images/logos/BrookStack2-01.png'],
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