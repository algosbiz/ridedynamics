import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ProductPage from "@/components/product/ProductPage";
import { brakesPage } from "@/data/product-pages";

export const metadata: Metadata = pageMetadata({
  title: "Accossato Brake Components Gold Coast | Ride Dynamics",
  description:
    "Ride Dynamics stocks Accossato brake and clutch master cylinders, calipers, lines, discs, pads, handlebars and controls for your motorcycle.",
  path: "/brake-components",
});

export default function BrakeComponentsPage() {
  return <ProductPage content={brakesPage} />;
}
