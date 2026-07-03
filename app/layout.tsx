import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://lovewaterco.com"),
  title: "Love Water - Clean Water for Everyone | Rio Grande Valley Water Solutions",
  description: "Expert water treatment installations across the Rio Grande Valley. Water softeners, RO systems, and whole-house filtration for Brownsville, McAllen, Harlingen, and beyond. Free water testing!",
  keywords: "water softener, reverse osmosis, RO system, water filtration, Rio Grande Valley, Brownsville, McAllen, Harlingen, water treatment, whole house filter",
  openGraph: {
    title: "Love Water - Clean Water for Everyone | RGV Water Treatment",
    description: "Professional water treatment installations across the Rio Grande Valley. Get your free water quality consultation today!",
    url: "https://lovewaterco.com",
    siteName: "Love Water",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Love Water - Clean Water for Everyone",
    description: "Expert water treatment installations across the Rio Grande Valley. Free water testing available!",
    images: ["/og-image.jpg"],
  },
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
        <BottomNav />
      </body>
    </html>
  );
}