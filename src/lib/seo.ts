import type { Metadata } from "next";
import { contactInfo } from "@/data/contact";
import { site } from "@/data/site";

// Search and sharing metadata for every page, built in one place so the
// title, description, canonical address, Open Graph and Twitter card of a
// page always agree with each other.
//
// The share image is public/og-image.png (1200x630). It is set here, on
// every page, because a page's own openGraph replaces the layout's.

type PageSeo = {
  title: string; // the full <title>, brand included
  description: string; // keep it under ~155 characters
  path: string; // e.g. "/about"
};

const shareImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Ride Dynamics, motorcycle suspension and brake specialist on the Gold Coast. Call 0433 571 482.",
};

export function absoluteUrl(path: string) {
  return path === "/" ? site.productionUrl : `${site.productionUrl}${path}`;
}

export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: path,
      title,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}

// ---- Structured data (JSON-LD) ------------------------------------------

// The business itself. schema.org has a type for exactly this kind of
// shop: MotorcycleRepair, a kind of LocalBusiness. Only facts already on
// the site are used; opening hours are left out because the site does not
// state them.
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MotorcycleRepair",
    "@id": `${site.productionUrl}/#business`,
    name: site.name,
    description:
      "Motorcycle suspension tuning shop: service, repairs and performance modifications to suspension units for all types of motorcycles, plus brake components and lubricants.",
    url: site.productionUrl,
    logo: `${site.productionUrl}/images/logo/ride-dynamics-logo.png`,
    image: `${site.productionUrl}/images/about/ride-dynamics-workshop.png`,
    telephone: contactInfo.phoneHref.replace("tel:", ""),
    email: contactInfo.emails[0],
    taxID: `ABN ${contactInfo.abn}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: contactInfo.postal.street,
      addressLocality: contactInfo.postal.locality,
      addressRegion: contactInfo.postal.region,
      postalCode: contactInfo.postal.postcode,
      addressCountry: contactInfo.postal.country,
    },
    areaServed: { "@type": "City", name: "Gold Coast" },
    brand: ["K-Tech", "Accossato", "Rock Oil"].map((name) => ({
      "@type": "Brand",
      name,
    })),
  };
}

// Home > page, matching the breadcrumb shown at the top of inner pages.
export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.productionUrl },
      { "@type": "ListItem", position: 2, name, item: absoluteUrl(path) },
    ],
  };
}

// Serialises JSON-LD for a <script> tag. "<" is escaped so no value can
// ever close the tag early.
export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
