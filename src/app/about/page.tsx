import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import CallBand from "@/components/ui/CallBand";
import Figure from "@/components/ui/Figure";
import SectionHead from "@/components/ui/SectionHead";
import SheetHero from "@/components/ui/SheetHero";
import { aboutGallery, aboutParagraphs } from "@/data/about";

export const metadata: Metadata = pageMetadata({
  title: "About Ride Dynamics | Gold Coast Suspension Tuning",
  description:
    "Ride Dynamics is a Gold Coast based Motorcycle Suspension Tuning Business, covering all aspects of motorcycle suspension for all types of motorcycles.",
  path: "/about",
});

// The story is told as a logbook. Each entry is one paragraph of the
// original About page; the stamp is a label for it, taken from that
// paragraph (the years are the ones the paragraph itself mentions).
const log = [
  { stamp: "Before", title: "From Salter Engineering" },
  { stamp: "2014 – 2016", title: "Ride Dynamics is born" },
  { stamp: "The brands", title: "Brands we raced on" },
  { stamp: "Today", title: "What we offer" },
  { stamp: "Always", title: "Our promise" },
];

const tilts = [-1.6, 1.2, -0.6, 1.8, -1.1];

export default function AboutPage() {
  return (
    <div className="page about">
      <SheetHero
        path="/about"
        sheet="02"
        field="About"
        eyebrow="Gold Coast motorcycle suspension tuning"
        title="About us"
        lead="Ride Dynamics is a Gold Coast based Motorcycle Suspension Tuning Business."
        actions={
          <>
            <a className="btn" href="#story">
              Read the logbook
            </a>
            <Link className="link" href="/services">
              Our services
            </Link>
          </>
        }
        visual={
          <figure className="about-portrait">
            <span className="print__tape" aria-hidden="true" />
            <Image
              src="/images/about/ride-dynamics-workshop.png"
              alt="The Ride Dynamics workshop"
              width={454}
              height={347}
              preload
              sizes="(min-width: 851px) 40vw, 90vw"
            />
            <Image
              className="about-portrait__emblem"
              src="/images/about/ride-dynamics-emblem.png"
              alt="Ride Dynamics emblem"
              width={339}
              height={339}
              sizes="140px"
            />
            <figcaption className="mono">
              <b>Fig. 00</b> The workshop, Yatala QLD
            </figcaption>
          </figure>
        }
      />

      <section id="story" className="section logbook" aria-labelledby="story-title">
        <div className="logbook__head">
          <SectionHead
            index="01"
            kicker="Logbook"
            title="How we got here"
            id="story-title"
          />
        </div>
        <ol className="logbook__entries">
          {aboutParagraphs.map((text, index) => (
            <li className="logbook__entry" key={log[index].title} data-reveal>
              <p className="logbook__stamp mono">
                <span>Entry {String(index + 1).padStart(2, "0")}</span>
                <span>{log[index].stamp}</span>
              </p>
              <h3 className="logbook__title">{log[index].title}</h3>
              <p className="logbook__text">{text.trim()}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section pinboard-section" aria-labelledby="gallery-title">
        <SectionHead
          index="02"
          kicker="On the bench"
          title="Suspension work"
          id="gallery-title"
        />
        <div className="pinboard pinboard--strip">
          {aboutGallery.map((image, index) => (
            <Figure
              key={image.src}
              image={image}
              number={index + 1}
              tilt={tilts[index]}
              sizes="(min-width: 851px) 240px, 45vw"
            />
          ))}
        </div>
      </section>

      <CallBand title="Talk to the tuners">
        <p>{aboutParagraphs[4]}</p>
      </CallBand>
    </div>
  );
}
