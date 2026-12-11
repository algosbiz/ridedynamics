import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ContactForm from "@/components/home/ContactForm";
import SectionHead from "@/components/ui/SectionHead";
import SheetHero from "@/components/ui/SheetHero";
import SpecTable from "@/components/ui/SpecTable";
import { contactInfo } from "@/data/contact";
import { site } from "@/data/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Ride Dynamics | Yatala, Gold Coast QLD",
  description:
    "Contact Ride Dynamics, motorcycle suspension and brake specialist. 22/55 Commerce Circuit, Yatala, Queensland 4207. Phone 0433 571 482.",
  path: "/contact",
});

export default function ContactPage() {
  const webAddress = site.productionUrl.replace(/^https?:\/\//, "");
  return (
    <div className="page contact-page">
      <SheetHero
        path="/contact"
        sheet="07"
        field="Contact"
        eyebrow="Motorcycle suspension and brake specialist"
        title="Contact"
        lead="Call, email or send an enquiry to the workshop at Yatala, Queensland."
        actions={
          <>
            <a className="btn" href={contactInfo.phoneHref}>
              Call {contactInfo.phone}
            </a>
            <a className="link" href="#enquiry">
              Send an enquiry
            </a>
          </>
        }
      />

      <section className="section contact-dial" aria-label="Phone">
        <a className="contact-dial__number" href={contactInfo.phoneHref}>
          <span className="mono">Mobile</span>
          <span className="spring-type" data-spring="expand">
            {contactInfo.phone}
          </span>
        </a>
      </section>

      <section
        id="enquiry"
        className="section contact-sheet"
        aria-labelledby="enquiry-title"
      >
        <div className="contact-sheet__form">
          <SectionHead
            index="01"
            kicker="Enquiry"
            title="Tell us about your bike"
            id="enquiry-title"
          />
          <ContactForm />
        </div>
        <aside className="datasheet" aria-labelledby="details-title" data-reveal>
          <p className="datasheet__head mono">
            <span id="details-title">Details</span>
            <span>Ride Dynamics</span>
          </p>
          <SpecTable
            caption="Contact details"
            specs={[
              {
                label: "Mobile",
                value: <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>,
              },
              {
                label: "Email",
                value: (
                  <span className="stack">
                    {contactInfo.emails.map((email) => (
                      <a key={email} href={`mailto:${email}`}>
                        {email}
                      </a>
                    ))}
                  </span>
                ),
              },
              {
                label: "Address",
                value: (
                  <address>
                    {contactInfo.address.map((line) => (
                      <span className="block" key={line}>
                        {line}
                      </span>
                    ))}
                  </address>
                ),
              },
              {
                label: "Web",
                value: <a href={site.productionUrl}>{webAddress}</a>,
              },
              { label: "ABN", value: contactInfo.abn },
            ]}
          />
        </aside>
      </section>
    </div>
  );
}
