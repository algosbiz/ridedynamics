import type { ReactNode } from "react";
import Link from "next/link";
import { contactInfo } from "@/data/contact";

// The closing call to action on inner pages: a black band with the phone
// number set huge, like the number stencilled on the workshop door.
export default function CallBand({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="call-band" aria-labelledby="call-title">
      <div className="call-band__inner">
        <p className="mono label">Next step</p>
        <h2 className="call-band__title" id="call-title">
          {title}
        </h2>
        {children && <div className="call-band__text">{children}</div>}
        <a className="call-band__phone" href={contactInfo.phoneHref}>
          <span className="mono">Call</span>
          <span className="spring-type" data-spring="expand">
            {contactInfo.phone}
          </span>
        </a>
        <div className="actions">
          <Link className="btn btn--light" href="/contact">
            Send an enquiry
          </Link>
          <a className="link link--light" href={`mailto:${contactInfo.emails[0]}`}>
            {contactInfo.emails[0]}
          </a>
        </div>
      </div>
    </section>
  );
}
