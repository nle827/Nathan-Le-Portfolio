import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://nathan-le-portfolio.vercel.app"),
  title: {
    default: "Nathan Le | Software & Business Systems Developer",
    template: "%s | Nathan Le",
  },
  description:
    "Nathan Le is a software developer in Los Angeles who builds business systems: a year of Salesforce development at Homze, live event IT for the LA Clippers, and Trueline, a public job-management demo.",
  openGraph: {
    title: "Nathan Le | Software & Business Systems Developer",
    description:
      "Software developer in Los Angeles who builds business systems. See Trueline, a job-management demo from estimate to paid receipt.",
    url: "https://nathan-le-portfolio.vercel.app/dev",
    siteName: "Nathan Le",
    images: [{ url: "/images/headshot.webp", width: 1200, height: 1200 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nathan Le | Software & Business Systems Developer",
    description:
      "Software developer in Los Angeles who builds business systems. See Trueline, a job-management demo from estimate to paid receipt.",
    images: ["/images/headshot.webp"],
  },
};

export default function DevLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
