import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nathanale.com"),
  title: "Nathan Le",
  description:
    "Nathan Le is a software developer and designer in Los Angeles. See his development work or his design work.",
  openGraph: {
    title: "Nathan Le",
    description: "I build the systems businesses run on and the brands people remember. Developer and designer in Los Angeles.",
    url: "https://nathanale.com",
    siteName: "Nathan Le",
    images: [{ url: "/images/og-home.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nathan Le",
    description: "I build the systems businesses run on and the brands people remember. Developer and designer in Los Angeles.",
    images: ["/images/og-home.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
