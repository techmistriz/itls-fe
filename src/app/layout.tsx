import "./globals.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import RecaptchaProvider from "@/src/components/providers/RecaptchaProvider";
import SiteLoader from "../components/layout/SiteLoader";
import { Toaster } from "react-hot-toast";
import type { Metadata } from "next";

const siteUrl = "https://www.maels.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title:
    "The Lex Witness 11th Annual Media, Advertising & Entertainment Legal Summit 2026",

  description: "8th October 2026, Taj Santacruz, Mumbai",

  alternates: {
    canonical: siteUrl,
  },

  openGraph: {
    title:
      "The Lex Witness 11th Annual Media, Advertising & Entertainment Legal Summit 2026",
    description: "8th October 2026, Taj Santacruz, Mumbai",
    url: siteUrl,
    siteName:
      "The Lex Witness 11th Annual Media, Advertising and Entertainment Legal Summit",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.maels.in/wp-content/uploads/2026/08/LW-Brand.jpeg",
        width: 300,
        height: 300,
        alt: "The Lex Witness 11th Annual Media, Advertising & Entertainment Legal Summit 2026",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "The Lex Witness 11th Annual Media, Advertising & Entertainment Legal Summit 2026",
    description: "8th October 2026, Taj Santacruz, Mumbai",
    images: ["https://www.maels.in/wp-content/uploads/2026/08/LW-Brand.jpeg"],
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
