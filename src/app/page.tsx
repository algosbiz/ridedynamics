import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/home/ContactForm";
import Faq from "@/components/ui/Faq";
import SectionHead from "@/components/ui/SectionHead";
import Shock from "@/components/ui/Shock";
import WorkOrder from "@/components/ui/WorkOrder";
import { aboutParagraphs } from "@/data/about";
import { contactInfo, footerServices } from "@/data/contact";
import {
  homeCategories,
  homeIntro,
  homeLead,
  homeStoreLead,
  homeStoreNote,
  homeTagline,
} from "@/data/home";
import {
  brakesPage,
  lubricantsPage,
  suspensionPage,
} from "@/data/product-pages";
import {
  servicesIntro,
  servicesList,
  servicesSideImages,
  serviceTitles,
} from "@/data/services";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: site.homeTitle,
  description:
    "Ride Dynamics is a Gold Coast motorcycle suspension tuning shop, specialising in service, repairs and performance modifications to suspension units for all types of motorcycles.",
  alternates: { canonical: "/" },
};

const brands = [suspensionPage, brakesPage, lubricantsPage];

// One short fact per brand for the brand rows, read from each brand's
// own datasheet so the homepage never says anything the brand page doesn't.
const brandFacts = [
  suspensionPage.specs.find((spec) => spec.label === "Track record")!.value,
  `Since ${brakesPage.specs.find((spec) => spec.label === "Since")!.value}`,
  `Established ${lubricantsPage.specs.find((spec) => spec.label === "Established")!.value}`,
];

// The homepage shows a short work order; the full list is on /services.
const featuredJobs = [0, 4, 1, 8];

const faq = [
  ...suspensionPage.faq.slice(0, 2),
  ...brakesPage.faq.slice(0, 2),
  lubricantsPage.faq[0],
];

export default function HomePage() {
  return (
    <div className="page home">
      {/* 00 — Hero ------------------------------------------------ */}
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="sheet-head mono" aria-hidden="true">
          <span>
            Sheet <b>01</b>
          </span>
          <span>Setup sheet</span>
          <span className="sheet-head__wide">Gold Coast · Yatala QLD</span>
          <span className="sheet-head__wide">
            Suspension · Brakes · Lubricants
          </span>
        </div>

        <h1 className="home-hero__title" id="hero-title" aria-label={homeTagline}>
          <span className="home-hero__line home-hero__line--small" aria-hidden="true">
            Motorcycle
          </span>
          <span className="home-hero__line home-hero__line--big" aria-hidden="true">
            <span className="spring-type" data-spring="compress">
              Suspension
            </span>
          </span>
          <span className="home-hero__shock" aria-hidden="true">
            <Shock coils={12} />
          </span>
          <span className="home-hero__line home-hero__line--right" aria-hidden="true">
            <span className="hl">&amp; brake</span> specialist
          </span>
        </h1>

        <div className="home-hero__foot">
          <p className="lead">{homeLead}</p>
          <div className="actions">
            <a className="btn" href="#range">
              Browse the range
            </a>
            <a className="link" href={contactInfo.phoneHref}>
              Call {contactInfo.phone}
            </a>
          </div>
          <ol className="home-hero__scale mono" aria-label="What we do">
            {footerServices.map((word, index) => (
              <li key={word}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {word}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 01 — Intro ----------------------------------------------- */}
      <section className="section home-intro" aria-labelledby="intro-title">
        <p className="mono label" data-reveal>
          <span className="section-head__index">01</span>First and foremost
        </p>
        <h2 className="home-intro__statement" id="intro-title" data-reveal>
          A motorcycle suspension tuning shop. Service, repairs and
          performance modifications, for{" "}
          <span className="hl">all types of motorcycles</span> and all types of
          riding.
        </h2>
        <div className="home-intro__cols" data-reveal>
          <p>{homeIntro[0]}</p>
          <p>{homeIntro[1]}</p>
        </div>
      </section>

      {/* 02 — The range ------------------------------------------- */}
      <section id="range" className="section" aria-labelledby="range-title">
        <SectionHead
          index="02"
          kicker="The range"
          title="Suspension, brakes and lubricants"
          id="range-title"
        >
          <p>{homeStoreNote}</p>
        </SectionHead>
        <ul className="bins">
          {homeCategories.map((category, index) => {
            const brand = brands[index];
            return (
              <li className="bin" key={category.href} data-reveal>
                <Link href={category.href} className="bin__link">
                  <p className="bin__head mono">
                    <span>Bin {"ABC"[index]}</span>
                    <span>{brand.brand}</span>
                  </p>
                  <div className="bin__window">
                    <Image
                      src={category.image}
                      alt={category.alt}
                      width={184}
                      height={281}
                      sizes="(min-width: 851px) 240px, 50vw"
                    />
                  </div>
                  <span className="bin__dim" data-dim aria-hidden="true" />
                  <h3 className="bin__title">{category.caption.join(" ")}</h3>
                  <p className="bin__text">{brand.lead}</p>
                  <span className="bin__more mono" aria-hidden="true">
                    Open sheet <span className="arrow">→</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 03 — Work order ------------------------------------------ */}
      <section className="section home-jobs" aria-labelledby="jobs-title">
        <div className="home-jobs__head">
          <SectionHead
            index="03"
            kicker="Work order"
            title="Suspension tuning, first and foremost"
            id="jobs-title"
          >
            <p>{servicesIntro}</p>
          </SectionHead>
          <Link className="btn btn--ghost" href="/services">
            All ten services
          </Link>
        </div>
        <WorkOrder
          jobs={featuredJobs.map((index) => ({
            title: serviceTitles[index],
            text: servicesList[index],
          }))}
        />
      </section>

      {/* 04 — Workshop (dark) ------------------------------------- */}
      <section className="workshop" aria-labelledby="workshop-title">
        <div className="workshop__inner">
          <p className="mono label">
            <span className="section-head__index">04</span>The workshop
          </p>
          <h2 className="workshop__title" id="workshop-title">
            <span className="spring-type">Built on our own racing</span>
          </h2>
          <div className="workshop__grid">
            <figure className="print print--dark" data-reveal>
              <span className="print__tape" aria-hidden="true" />
              <Image
                src="/images/home/ride-dynamics-racing-suspension-gold-coast.jpg"
                width={655}
                height={202}
                sizes="(min-width: 851px) 46vw, 90vw"
                alt="Ride Dynamics racing suspension, Gold Coast"
              />
              <figcaption className="mono">
                <b>Fig. 01</b> Racing suspension, Gold Coast
              </figcaption>
            </figure>
            <blockquote className="workshop__quote" data-reveal>
              <p>
                “We use everything ourselves, giving us the confidence to
                provide our customers with the best service and advice
                possible.”
              </p>
              <footer className="mono">Ride Dynamics</footer>
            </blockquote>
            <figure className="print print--dark print--tall" data-reveal>
              <span className="print__tape" aria-hidden="true" />
              <Image
                {...servicesSideImages[2]}
                alt={servicesSideImages[2].alt}
                sizes="(min-width: 851px) 22vw, 60vw"
              />
              <figcaption className="mono">
                <b>Fig. 02</b> On the bench
              </figcaption>
            </figure>
            <div className="workshop__story" data-reveal>
              <p>{aboutParagraphs[0].split(". ").slice(0, 2).join(". ")}.</p>
              <Link href="/about" className="link link--light">
                About Ride Dynamics
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — Brands ---------------------------------------------- */}
      <section className="section" aria-labelledby="brands-title">
        <SectionHead
          index="05"
          kicker="Our brands"
          title="Proven winners the world over"
          id="brands-title"
        />
        <ul className="brands">
          {brands.map((brand, index) => (
            <li key={brand.brand} data-reveal>
              <Link className="brand-row" href={homeCategories[index].href}>
                <span className="brand-row__no mono" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="brand-row__name">{brand.brand}</span>
                <span className="brand-row__meta">
                  <span className="brand-row__title">{brand.title}</span>
                  <span className="brand-row__fact mono">{brandFacts[index]}</span>
                </span>
                <span
                  className={`brand-row__logo ${brand.logoOnDark ? "brand-row__logo--dark" : ""}`}
                  aria-hidden="true"
                >
                  <Image {...brand.logo} alt="" sizes="200px" />
                </span>
                <span className="brand-row__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="brands__note" data-reveal>
          {homeStoreLead}
        </p>
      </section>

      {/* 06 — FAQ ------------------------------------------------- */}
      <section className="section home-faq" aria-labelledby="faq-title">
        <SectionHead
          index="06"
          kicker="Questions"
          title="Before you ask"
          id="faq-title"
        >
          <p>Motorcycle suspension, brake components and lubricants.</p>
        </SectionHead>
        <Faq items={faq} />
      </section>

      {/* 07 — Contact --------------------------------------------- */}
      <section id="contact" className="section home-contact" aria-labelledby="contact-title">
        <div className="home-contact__head">
          <p className="mono label">
            <span className="section-head__index">07</span>Book it in
          </p>
          <h2 className="home-contact__title" id="contact-title">
            Bring the bike. <span className="hl">We’ll sort the ride.</span>
          </h2>
          <a className="home-contact__phone" href={contactInfo.phoneHref}>
            <span className="mono">Call</span>
            {contactInfo.phone}
          </a>
          <dl className="home-contact__details">
            <div>
              <dt className="mono">Write</dt>
              <dd>
                {contactInfo.emails.map((email) => (
                  <a key={email} href={`mailto:${email}`}>
                    {email}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="mono">Visit</dt>
              <dd>
                <address>
                  {contactInfo.address.map((line) => (
                    <span className="block" key={line}>
                      {line}
                    </span>
                  ))}
                </address>
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </section>
    </div>
  );
}
