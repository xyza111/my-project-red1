import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono, Manrope } from "next/font/google";
import { MotionProvider } from "@/components/motion";
import { InquiryBagProvider } from "@/components/providers/InquiryBagContext";
import { InquiryBagDrawer } from "@/components/ui/InquiryBagDrawer";
import { siteConfig } from "@/config/site";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "RED1",
    "RNW Cosmetics",
    "DER. CONCENTRATE",
    "skincare",
    "clinical cosmetics",
    "serums",
    "barrier care",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    locale: "en_US",
    images: [
      {
        url: "/images/hero-vessel.jpg",
        width: 1200,
        height: 1600,
        alt: "RED1 editorial frosted glass vessel study",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F6F2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${manrope.variable} ${ibmPlexMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-canvas font-sans text-ink antialiased">
        <MotionProvider>
          <InquiryBagProvider>
            {children}
            <InquiryBagDrawer />
          </InquiryBagProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
