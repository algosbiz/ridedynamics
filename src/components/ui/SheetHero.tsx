import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { breadcrumbJsonLd, jsonLd } from "@/lib/seo";

// The opening of every inner page, laid out like the head of a setup
// sheet: a row of typewriter fields, then the page title set very wide.
// The title is a "spring": it compresses as the visitor scrolls past.

type SheetHeroProps = {
  path: string; // the page's own address, e.g. "/about"
  sheet: string; // e.g. "02"
  field: string; // short label in the sheet header, e.g. "About"
  eyebrow: string;
  title: string;
  lead?: string;
  actions?: ReactNode;
  visual?: ReactNode;
  className?: string;
};

export default function SheetHero({
  path,
  sheet,
  field,
  eyebrow,
  title,
  lead,
  actions,
  visual,
  className = "",
}: SheetHeroProps) {
  return (
    <section
      className={`sheet-hero ${visual ? "sheet-hero--visual" : ""} ${className}`}
      aria-labelledby="page-title"
    >
      <div className="sheet-head mono" aria-hidden="true">
        <span>
          Sheet <b>{sheet}</b>
        </span>
        <span>{field}</span>
        <span className="sheet-head__wide">Ride Dynamics · Yatala QLD</span>
      </div>
      <nav className="sheet-hero__crumbs mono" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{field}</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbJsonLd(field, path))}
      />
      <h1
        className="sheet-hero__title"
        id="page-title"
        style={
          {
            "--chars": title.length,
            "--word": Math.max(...title.split(" ").map((word) => word.length)),
          } as CSSProperties
        }
      >
        <span className="spring-type" data-spring="compress">
          {title.split(" ").map((word, index) => (
            <span className="word" key={index}>
              {index > 0 && " "}
              {word}
            </span>
          ))}
        </span>
        {/* The eyebrow is part of the heading, so the h1 reads in full
            ("About us, Gold Coast motorcycle suspension tuning"). It is
            shown above the big title by CSS order. */}
        <span className="sr-only">, </span>
        <span className="sheet-hero__eyebrow mono">{eyebrow}</span>
      </h1>
      {visual && <div className="sheet-hero__visual">{visual}</div>}
      {(lead || actions) && (
        <div className="sheet-hero__body">
          {lead && <p className="lead">{lead}</p>}
          {actions && <div className="actions">{actions}</div>}
        </div>
      )}
    </section>
  );
}
