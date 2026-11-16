import type { NavItem } from "@/types";
import {
  brakesPage,
  lubricantsPage,
  suspensionPage,
} from "@/data/product-pages";

// The main menu, in the same order as the original website.
// The desktop header and the mobile menu both read this one list,
// so adding or renaming a link here updates both.
export const navItems: NavItem[] = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "SERVICES", href: "/services" },
  { label: "SUSPENSION PARTS", href: "/suspension-parts" },
  { label: "BRAKE COMPONENTS", href: "/brake-components" },
  { label: "LUBRICANTS", href: "/lubricants" },
  { label: "CONTACT", href: "/contact" },
];

// The original site has an "ONLINE STORE / CART" menu item, but it is
// commented out in the live HTML, so visitors never actually see it.
// We match the live site and keep it hidden. Change this to `true` to
// show it again - but confirm the store address below is still correct.
export const showOnlineStoreLink = false;

export const onlineStoreUrl = "http://shop.ridedynamics.com.au";
export const onlineStoreLabel = "ONLINE STORE / CART";

// The header groups the three product pages under one "Parts" menu, so
// the bar only carries four links. The footer, the sitemap and the mobile
// menu's page list still read navItems above.
export const partsPages = [suspensionPage, brakesPage, lubricantsPage];

export const headerLinks = navItems.filter(
  (item) =>
    item.href !== "/" && !partsPages.some((page) => page.href === item.href),
);
