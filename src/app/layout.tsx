import type { Metadata } from "next";
import { Archivo, Courier_Prime } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./sheet.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TravelGauge from "@/components/layout/TravelGauge";
import MotionDirector from "@/components/motion/MotionDirector";
import { isProduction, site } from "@/data/site";
import { businessJsonLd, jsonLd } from "@/lib/seo";

// Archivo carries the whole site. Its width axis (62%-125%) is what lets
// the display type compress and rebound like a spring.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// The labels are the typed fields of a workshop setup sheet, so they are
// set in a real typewriter face rather than a coding font.
const typewriter = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-typewriter",
  display: "swap",
});

export const metadata: Metadata = {
  // Makes every canonical URL below resolve against the live domain.
  metadataBase: new URL(site.productionUrl),
  title: site.homeTitle,
  applicationName: site.name,
  // Preview and local builds must not be indexed as copies of the real site.
  robots: isProduction
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang={site.lang}
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${typewriter.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        {/* Who the business is, for search engines (LocalBusiness). */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(businessJsonLd())}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1 overflow-x-clip">
          {children}
        </main>
        <Footer />
        <TravelGauge />
        <MotionDirector />
      </body>
    </html>
  );
}
