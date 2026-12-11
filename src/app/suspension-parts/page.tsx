import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ProductPage from "@/components/product/ProductPage";
import { suspensionPage } from "@/data/product-pages";

export const metadata: Metadata = pageMetadata({
  title: "K-Tech Suspension Parts Gold Coast | Ride Dynamics",
  description:
    "Ride Dynamics stocks K-Tech Suspension. Championship winning forks, shocks, springs and cartridges for road bikes, dirt bikes and cruisers.",
  path: "/suspension-parts",
});

export default function SuspensionPartsPage() {
  return <ProductPage content={suspensionPage} />;
}
