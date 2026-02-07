import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: {
    template: '%s | LuxeAura Clinic',
    default: 'LuxeAura Clinic - Premium Aesthetic Center Bangkok',
  },
  description: "Experience world-class aesthetic treatments with a clinical touch of luxury. HIFU, Botox, and Facial Sculpting experts in Bangkok.",
  keywords: ["Aesthetic Clinic Bangkok", "HIFU Thailand", "Luxury Beauty Clinic", "Botox Bangkok", "LuxeAura"],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://luxeaura-clinic.com',
    siteName: 'LuxeAura Clinic',
  },
};

import JsonLd from "@/components/layout/JsonLd";
import AIChatWidget from "@/components/features/AIChatWidget";
import Providers from "./providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">

      <body className={`bg-background-light text-text-dark antialiased ${inter.className} ${playfair.variable}`}>
        <Providers>
          <JsonLd />
          {children}
          <AIChatWidget />
        </Providers>
      </body>
    </html>
  );
}
