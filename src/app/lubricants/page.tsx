import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ProductPage from "@/components/product/ProductPage";
import { lubricantsPage } from "@/data/product-pages";

export const metadata: Metadata = pageMetadata({
  title: "Rock Oil Motorcycle Lubricants | Ride Dynamics",
  description:
    "Ride Dynamics supplies Rock Oil motorcycle lubricants. Established in 1928, Rock Oil is the official lubricant of the MCE British Superbike Series.",
  path: "/lubricants",
});

export default function LubricantsPage() {
  return <ProductPage content={lubricantsPage} />;
}
