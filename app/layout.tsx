import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/layout/CustomCursor";
import LenisProvider from "@/components/layout/LenisProvider";
import Navigation from "@/components/layout/Navigation";
import ScrollProgress from "@/components/layout/ScrollProgress";
import PageTransition from "@/components/layout/PageTransition";
import ChatWidget from "@/components/chat/ChatWidget";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Lumière Aesthetics — The science of becoming yourself.",
  description: "Ultra-premium skin clinic in Mayfair, London. Founded by Dr. Elara Voss.",
  keywords: ["aesthetics clinic", "Mayfair", "London", "skin clinic", "Dr Elara Voss"],
  openGraph: {
    title: "Lumière Aesthetics",
    description: "The science of becoming yourself.",
    siteName: "Lumière Aesthetics",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <LenisProvider />
        <CustomCursor />
        <ScrollProgress />
        <PageTransition />
        <Navigation />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
