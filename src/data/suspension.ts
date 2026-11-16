import type { PageImage } from "@/types";

// Suspension Parts page (K-Tech). Lives at /suspension-parts,
// the original address was /k-tech.html.

export const suspensionLogo: PageImage = {
  src: "/images/suspension/k-tech-logo.png",
  alt: "K-Tech Suspension",
  width: 469,
  height: 179,
};

export const suspensionParagraphs = [
  "Here at Ride Dynamics we are first and foremost a suspension tuning business dedicated to improving peoples riding experiences. We don't compromise on the products we choose to stock and use. When we started Ride Dynamics we had the choice of what suspension components we would offer our customers. After many years using multiple brands of suspension we got to know the pros and cons of each brand. When the time came to make the choice, there was only one to be made..... K-tech. K-tech's approach to suspension is uncompromising and relentless evolution, ensuring the very best products available.",
  "This approach is evident in the results taken in whatever race series its entered into. Recently K-tech has swept the field in ASBK & NZSBK with multiple lap records and championship wins. Further afield K-tech have been winning in BSB, the most closely contested motorcycle championship competition of anywhere in the world. Further more K-tech has been leaving its mark in the Moto America championships and the WSS championships with Ten Kate Honda & Privateer Gino Rea. In motorcross circles K-tech has quickly become a force to be reckoned with taking championships all around the world. Put simply, IT JUST WORKS!!! Further more K-tech offers the same know how and technology to riders of road bikes, dirt bikes and cruisers.",
  "For over 20 years K-Tech have built on their incredible success in global road racing and motocross championships, constantly evolving and providing championship winning products.",
  "K-Tech Suspension have central European warehousing dedicated to supplying their international dealer network, a dedicated R&D team who are constantly developing new and innovative product and a training centre to ensure that all partners are fully trained and getting the most from the worlds leading suspension. K-Tech are ISO9001 accredited which along with our devotion, dedication, knowledge and passion shows that we are serious about providing our customers with world leading suspension.",
  "Click to go to our online store to see what K-tech products and services are available for your motorcycle.",
];

// The two large pictures below the text.
export const suspensionBottomImages: PageImage[] = [
  {
    src: "/images/suspension/k-tech-motocross.png",
    alt: "K-Tech equipped motocross bike",
    width: 230,
    height: 230,
  },
  {
    src: "/images/suspension/k-tech-road-racing.png",
    alt: "K-Tech equipped road racing motorcycle",
    width: 320,
    height: 229,
  },
];

// The product photos. These sit on a light background on the original
// site, so the page draws them in a white box.
//
// The file names came over from the old site and do not match what the
// photos show, so go by the comment above each one, not the file name.
// The names are kept because the files may already be indexed at these
// addresses. k-tech-shock-absorber.png is a steering damper, a part this
// page does not list, so it is not used here.

// A complete rear shock with its red spring.
export const suspensionRearShockImage: PageImage = {
  src: "/images/suspension/k-tech-cartridge.jpg",
  alt: "K-Tech rear shock absorber with red spring",
  width: 158,
  height: 118,
};

export const suspensionForkInternalsImage: PageImage = {
  src: "/images/suspension/k-tech-fork-internals.jpg",
  alt: "K-Tech fork internals",
  width: 158,
  height: 131,
};

// Two fork cartridges with their springs and a fitting tool.
export const suspensionCartridgeKitImage: PageImage = {
  src: "/images/suspension/k-tech-springs.jpg",
  alt: "K-Tech fork cartridges with springs",
  width: 264,
  height: 147,
};
