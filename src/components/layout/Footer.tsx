import FooterCredit from "@/components/layout/FooterCredit";
import { SheetIndex, SheetNumber } from "@/components/layout/FooterIndex";
import Coil from "@/components/ui/Coil";
import Shock from "@/components/ui/Shock";
import { contactInfo, footerServices } from "@/data/contact";
import { homeTagline } from "@/data/home";

// The footer closes every page like the title block in the corner of an
// engineering drawing: ruled fields for the workshop, an index of every
// sheet (page), contact details, and a strip of small fields along the
// bottom. Above it, the shock and wordmark from the home hero spring out
// as the footer scrolls in, so the page ends the way it starts.

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="footer-mark" data-spring-group aria-hidden="true">
          <p className="footer-mark__meta mono">
            <span>End of sheet</span>
            <span>Ride Dynamics · Yatala QLD</span>
          </p>
          <Shock coils={14} className="footer-mark__shock" />
          <p className="footer-mark__word">
            <span className="spring-type" data-spring="expand">
              Ride Dynamics
            </span>
          </p>
        </div>

        <div className="title-block">
          <div className="tb-cell tb-cell--brand">
            <p className="tb-label mono">Workshop</p>
            <p className="tb-brand">
              <Coil />
              <span>Ride Dynamics</span>
            </p>
            <p className="tb-tagline">{homeTagline}.</p>
            <ul className="tb-services mono">
              {footerServices.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <nav className="tb-cell tb-cell--index" aria-label="Footer">
            <p className="tb-label mono">Sheet index</p>
            <SheetIndex />
          </nav>

          <div className="tb-cell">
            <p className="tb-label mono">Call</p>
            <a className="tb-phone" href={contactInfo.phoneHref}>
              {contactInfo.phone}
            </a>
            <p className="tb-label mono tb-label--gap">Write</p>
            <ul className="tb-list">
              {contactInfo.emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="tb-cell">
            <p className="tb-label mono">Visit</p>
            <address className="tb-list">
              {contactInfo.address.map((line) => (
                <span className="block" key={line}>
                  {line}
                </span>
              ))}
            </address>
          </div>

          <div className="tb-strip mono">
            <span className="tb-field">ABN {contactInfo.abn}</span>
            <span className="tb-field">Gold Coast · Yatala QLD</span>
            <span className="tb-field">
              <SheetNumber />
            </span>
            <span className="tb-field tb-field--grow">
              <FooterCredit builtInYear={new Date().getFullYear()} />
            </span>
            <a className="tb-field tb-top" href="#main">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
