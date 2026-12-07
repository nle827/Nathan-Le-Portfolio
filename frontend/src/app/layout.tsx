import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nathan-le-portfolio.vercel.app"),
  title: "Nathan Le",
  description:
    "Nathan Le is a software developer and designer in Los Angeles. See his development work or his design work.",
  openGraph: {
    title: "Nathan Le",
    description: "Software developer in Los Angeles. I build and design the systems that businesses run on.",
    url: "https://nathan-le-portfolio.vercel.app",
    siteName: "Nathan Le",
    images: [{ url: "/images/headshot.webp", width: 1200, height: 1200 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nathan Le",
    description: "Software developer in Los Angeles. I build and design the systems that businesses run on.",
    images: ["/images/headshot.webp"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
