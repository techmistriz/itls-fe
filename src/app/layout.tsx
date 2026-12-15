import "./globals.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import RecaptchaProvider from "@/src/components/providers/RecaptchaProvider";
import SiteLoader from "../components/layout/SiteLoader";
import { Toaster } from "react-hot-toast";
import type { Metadata } from "next";

const siteUrl = "https://www.itlegalsummit.com";
const siteTitle = "The Lex Witness 11th Annual IT Legal Summit 2026";
const siteDescription =
  "Limited Seats Left! Register Now. The Lex Witness 11th Annual IT Legal Summit";
const ogImage = `${siteUrl}/wp-content/uploads/2023/10/LW-Brand.jpeg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: siteTitle,
  description: siteDescription,

  alternates: {
    canonical: siteUrl + "/",
  },

  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl + "/",
    siteName: siteTitle,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: ogImage,
        width: 300,
        height: 300,
        alt: siteTitle,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  other: {
    "article:modified_time": "2026-11-22T22:05:28+00:00",
    "og:image:type": "image/jpeg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-black antialiased">
        <SiteLoader />
        <RecaptchaProvider>
          <Header />
          <main>{children}</main>
          <Toaster position="bottom-right" />
          <Footer />
        </RecaptchaProvider>
      </body>
    </html>
  );
}
