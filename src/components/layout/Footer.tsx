import Link from "next/link";
import FooterCredit from "@/components/layout/FooterCredit";
import { contactInfo, footerServices } from "@/data/contact";
import { navItems } from "@/data/navigation";
import { toSentenceCase } from "@/lib/text";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__mark" aria-hidden="true">
          <span className="spring-type" data-spring="expand">
            Ride Dynamics
          </span>
        </p>

        <div className="site-footer__cols">
          <div>
            <p className="mono label">The workshop</p>
            <ul className="site-footer__services">
              {footerServices.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer">
            <p className="mono label">Pages</p>
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{toSentenceCase(item.label)}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mono label">Contact</p>
            <ul>
              <li>
                <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
              </li>
              {contactInfo.emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono label">Visit</p>
            <address>
              {contactInfo.address.map((line) => (
                <span className="block" key={line}>
                  {line}
                </span>
              ))}
            </address>
            <p className="mono site-footer__abn">ABN {contactInfo.abn}</p>
          </div>
        </div>

        <div className="site-footer__legal">
          <FooterCredit builtInYear={new Date().getFullYear()} />
          <a href="#main" className="mono">
            Back to the top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
