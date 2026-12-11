import type { MetadataRoute } from "next";
import { aboutGallery } from "@/data/about";
import { homeCategories } from "@/data/home";
import { navItems } from "@/data/navigation";
import {
  brakesPage,
  lubricantsPage,
  suspensionPage,
  type ProductPageContent,
} from "@/data/product-pages";
import { servicesBottomImages, servicesSideImages } from "@/data/services";
import { absoluteUrl } from "@/lib/seo";

// Next.js turns this file into /sitemap.xml automatically.
// The list of pages comes from the same menu as the header, so adding a
// page to src/data/navigation.ts also adds it to the sitemap.
//
// No lastModified date is given: the only date available here would be
// the time of the build, the same for every page, and search engines learn
// to ignore a date that changes on every deploy.

// The pictures a brand page shows: its logo, its 3D stand-in photo, the
// parts list and the photos below. Read from the same content the page
// renders, so the two cannot drift apart.
const productImages = (page: ProductPageContent) => [
  page.logo.src,
  page.modelFallback.src,
  ...page.range.map((item) => item.image.src),
  ...page.gallery.map((image) => image.src),
];

// The pictures each page shows. The old website listed its pictures in
// its sitemap too, so we keep doing that after the move - it helps them
// stay in Google Images. Only pictures actually on the page are listed.
const imagesByPage: Record<string, string[]> = {
  "/": [
    "/images/home/ride-dynamics-racing-suspension-gold-coast.jpg",
    ...homeCategories.map((category) => category.image),
    servicesSideImages[2].src,
  ],
  "/about": [
    "/images/about/ride-dynamics-workshop.png",
    "/images/about/ride-dynamics-emblem.png",
    ...aboutGallery.map((image) => image.src),
  ],
  "/services": [
    ...servicesSideImages.map((image) => image.src),
    ...servicesBottomImages.map((image) => image.src),
  ],
  "/suspension-parts": productImages(suspensionPage),
  "/brake-components": productImages(brakesPage),
  "/lubricants": productImages(lubricantsPage),
};

export default function sitemap(): MetadataRoute.Sitemap {
  return navItems.map((item) => ({
    url: absoluteUrl(item.href),
    images: [...new Set(imagesByPage[item.href] ?? [])].map(absoluteUrl),
  }));
}
