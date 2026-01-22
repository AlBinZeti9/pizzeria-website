import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import { restaurantInfo } from "@/data/restaurant";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: `${restaurantInfo.name} - ${restaurantInfo.tagline}`,
    template: `%s | ${restaurantInfo.name}`,
  },
  description: restaurantInfo.description,
  keywords: [
    "pizza Dakar",
    "restaurant italien Dakar",
    "pizza feu de bois",
    "pizzeria Yoff",
    "restaurant Yoff",
    "pizza halal Dakar",
    "livraison pizza Dakar",
  ],
  authors: [{ name: restaurantInfo.name }],
  creator: restaurantInfo.name,
  publisher: restaurantInfo.name,
  metadataBase: new URL("https://animapizzeria.com"),
  openGraph: {
    type: "website",
    locale: "fr_SN",
    url: "https://animapizzeria.com",
    siteName: restaurantInfo.name,
    title: restaurantInfo.name,
    description: restaurantInfo.description,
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
    <html lang="fr" className="scroll-smooth">
      <head>
        <StructuredData />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
