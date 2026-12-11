import Image from "next/image";
import CallBand from "@/components/ui/CallBand";
import Faq from "@/components/ui/Faq";
import Figure from "@/components/ui/Figure";
import SectionHead from "@/components/ui/SectionHead";
import SheetHero from "@/components/ui/SheetHero";
import SpecTable from "@/components/ui/SpecTable";
import HeroStage from "@/components/three/HeroStage";
import { contactInfo } from "@/data/contact";
import { showOnlineStoreLink } from "@/data/navigation";
import type { ProductPageContent } from "@/data/product-pages";

// The three brand pages (K-Tech, Accossato, Rock Oil) share this layout:
// a drafting-plate hero with the 3D part, a parts list, the brand story
// beside its datasheet, photos pinned to the sheet, and questions.

const sheets: Record<ProductPageContent["model"], string> = {
  suspension: "04",
  brake: "05",
  lubricants: "06",
};

export default function ProductPage({
  content,
}: {
  content: ProductPageContent;
}) {
  const { brand } = content;
  return (
    <div className={`page product product--${content.model}`}>
      <SheetHero
        path={content.href}
        sheet={sheets[content.model]}
        field={content.title}
        eyebrow={`${brand} · stocked and fitted by Ride Dynamics`}
        title={content.title}
        lead={content.lead}
        actions={
          <>
            <a href="#range" className="btn">
              See the range
            </a>
            <a href={contactInfo.phoneHref} className="link">
              Call {contactInfo.phone}
            </a>
          </>
        }
        visual={
          <HeroStage
            name={content.model}
            fallback={content.modelFallback}
            label={`${brand} ${content.title}, 3D view`}
            figure={`${brand} ${content.title.toLowerCase()}`}
          />
        }
      />

      <section id="range" className="section" aria-labelledby="range-title">
        <SectionHead
          index="01"
          kicker="Parts list"
          title={`${brand} parts we stock`}
          id="range-title"
        >
          <a className="link" href="#brand-story">
            Why {brand}
          </a>
        </SectionHead>
        <ol
          className={`parts ${content.range.length === 4 ? "parts--four" : ""}`}
        >
          {content.range.map((item, index) => (
            <li className="part" key={item.title} data-reveal>
              <p className="part__head mono">
                <span>Item {String(index + 1).padStart(2, "0")}</span>
                <span>{item.kicker}</span>
              </p>
              <div className="part__window">
                <Image
                  {...item.image}
                  alt={item.image.alt}
                  sizes="(min-width: 851px) 300px, 45vw"
                />
              </div>
              <h3 className="part__title">{item.title}</h3>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="brand-story"
        className="section story"
        aria-labelledby="story-title"
      >
        <div className="story__text">
          <SectionHead
            index="02"
            kicker={`Why ${brand}`}
            title={content.storyTitle}
            id="story-title"
          />
          <div className="story__body" data-reveal>
            {content.story.map((paragraph, index) => (
              <p className={index === 0 ? "lead" : undefined} key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <aside className="datasheet" aria-label={`${brand} at a glance`} data-reveal>
          <p className="datasheet__head mono">
            <span>Datasheet</span>
            <span>{brand}</span>
          </p>
          <div
            className={`datasheet__logo ${content.logoOnDark ? "datasheet__logo--dark" : ""}`}
          >
            <Image {...content.logo} alt={content.logo.alt} sizes="260px" />
          </div>
          <SpecTable specs={content.specs} caption={`${brand} at a glance`} />
        </aside>
      </section>

      {content.gallery.length > 0 && (
        <section
          className="section pinboard-section"
          aria-label={`${brand} on the bike`}
        >
          <div className="pinboard pinboard--two">
            {content.gallery.map((image, index) => (
              <Figure
                key={image.src}
                image={image}
                number={index + 1}
                tilt={index % 2 ? 1.4 : -1.2}
                sizes="(min-width: 851px) 34vw, 85vw"
              />
            ))}
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="faq-title">
        <SectionHead
          index="03"
          kicker="Questions"
          title="Questions riders ask"
          id="faq-title"
        />
        <Faq items={content.faq} />
      </section>

      <CallBand title={`Get ${brand} on your bike`}>
        <p>
          {showOnlineStoreLink
            ? content.storeLine
            : `Call or email Ride Dynamics about the ${brand} range.`}
        </p>
      </CallBand>
    </div>
  );
}
