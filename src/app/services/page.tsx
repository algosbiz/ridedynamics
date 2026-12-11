import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import CallBand from "@/components/ui/CallBand";
import Figure from "@/components/ui/Figure";
import SectionHead from "@/components/ui/SectionHead";
import SheetHero from "@/components/ui/SheetHero";
import WorkOrder from "@/components/ui/WorkOrder";
import Link from "next/link";
import { contactInfo } from "@/data/contact";
import { showOnlineStoreLink } from "@/data/navigation";
import {
  servicesBottomImages,
  servicesHeading,
  servicesIntro,
  servicesList,
  servicesListIntro,
  servicesOutro,
  servicesSideImages,
  serviceTitles,
} from "@/data/services";

export const metadata: Metadata = pageMetadata({
  title: "Motorcycle Suspension Services Gold Coast | Ride Dynamics",
  description:
    "Motorcycle suspension and brake servicing, repairs and upgrades on the Gold Coast, plus custom motorcycle building and rider development.",
  path: "/services",
});

// Which part of the bike each group of jobs works on.
const groups = [
  { label: "Front end", jobs: [0, 1, 2, 3] },
  { label: "Rear end", jobs: [4, 5, 6, 7] },
  { label: "Brakes & builds", jobs: [8, 9] },
];

export default function ServicesPage() {
  const photos = [
    servicesSideImages[1],
    servicesBottomImages[0],
    servicesSideImages[2],
    servicesBottomImages[1],
  ];
  return (
    <div className="page services">
      <SheetHero
        path="/services"
        sheet="03"
        field="Services"
        eyebrow="Motorcycle suspension, brakes and custom builds"
        title={servicesHeading}
        lead={servicesIntro}
        actions={
          <>
            <a className="btn" href="#list">
              Open the work order
            </a>
            <a className="link" href={contactInfo.phoneHref}>
              Book on {contactInfo.phone}
            </a>
          </>
        }
        visual={
          <div className="services-seal">
            <span className="services-seal__ring" aria-hidden="true" />
            <Image
              {...servicesSideImages[0]}
              alt={servicesSideImages[0].alt}
              preload
              sizes="(min-width: 851px) 260px, 200px"
            />
          </div>
        }
      />

      <section id="list" className="section" aria-labelledby="list-title">
        <SectionHead
          index="01"
          kicker="Work order"
          title="Ten jobs, done properly"
          id="list-title"
        >
          <p>{servicesListIntro}</p>
        </SectionHead>
        <div className="job-groups">
          {groups.map((group) => (
            <div className="job-group" key={group.label}>
              <p className="job-group__label mono">{group.label}</p>
              <WorkOrder
                start={group.jobs[0] + 1}
                jobs={group.jobs.map((index) => ({
                  title: serviceTitles[index],
                  text: servicesList[index],
                }))}
              />
            </div>
          ))}
        </div>
        {/* The original "go to our Online Store" line only makes sense
            while the store link is switched on (src/data/navigation.ts). */}
        <p className="services__outro">
          {showOnlineStoreLink ? (
            servicesOutro
          ) : (
            <>
              Call <a href={contactInfo.phoneHref}>{contactInfo.phone}</a> or{" "}
              <Link href="/contact">send an enquiry</Link> to book any of these
              jobs in.
            </>
          )}
        </p>
      </section>

      <section
        className="section pinboard-section"
        aria-labelledby="workshop-title"
      >
        <SectionHead
          index="02"
          kicker="The workshop"
          title="Suspension. Brakes. Custom builds."
          id="workshop-title"
        />
        <div className="pinboard pinboard--four">
          {photos.map((image, index) => (
            <Figure
              key={image.src}
              image={image}
              number={index + 1}
              tilt={[-1.4, 1, 1.6, -0.8][index]}
              sizes="(min-width: 851px) 30vw, 85vw"
            />
          ))}
        </div>
      </section>

      <CallBand title="Book your suspension in" />
    </div>
  );
}
