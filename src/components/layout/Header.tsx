"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { contactInfo } from "@/data/contact";
import {
  navItems,
  onlineStoreLabel,
  onlineStoreUrl,
  showOnlineStoreLink,
} from "@/data/navigation";
import { toSentenceCase } from "@/lib/text";

// The bar along the top of every page, and the full-screen menu used
// below 1151px. The bar slides away while scrolling down and comes back
// as soon as the visitor scrolls up or tabs into it.
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) toggle.current?.focus();
  };

  useEffect(() => {
    let previous = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - previous) > 4) {
        setHidden(y > previous && y > 160);
        previous = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open: lock the page, keep Tab inside the menu and
  // let Escape close it.
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu.current?.querySelector<HTMLElement>("a[href]")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const nodes = [
        toggle.current,
        ...(menu.current?.querySelectorAll<HTMLElement>("a[href]") ?? []),
      ].filter(Boolean) as HTMLElement[];
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = navItems.find((item) => item.href === pathname);

  return (
    <header
      className="site-header"
      data-hidden={hidden && !open ? "" : undefined}
      data-open={open ? "" : undefined}
      onFocusCapture={() => setHidden(false)}
    >
      <div className="site-header__bar">
        <Link
          className="site-header__brand"
          href="/"
          aria-label="Ride Dynamics home"
          onClick={() => close(false)}
        >
          <Image
            src="/images/logo/ride-dynamics-mark.png"
            width={27}
            height={30}
            alt=""
          />
          <span>Ride Dynamics</span>
        </Link>

        <nav className="site-header__nav" aria-label="Main menu">
          <ul>
            {navItems
              .filter((item) => item.href !== "/")
              .map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {toSentenceCase(item.label)}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <a className="site-header__call" href={contactInfo.phoneHref}>
          <span className="site-header__dot" aria-hidden="true" />
          {contactInfo.phone}
        </a>

        <button
          ref={toggle}
          className="site-header__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => (open ? close() : setOpen(true))}
        >
          <span className="label">{open ? "Close" : "Menu"}</span>
          <span className="site-header__burger" aria-hidden="true" />
        </button>
      </div>

      <div
        ref={menu}
        id="menu"
        className="site-menu"
        data-lenis-prevent
        hidden={!open}
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-label="Main menu"
      >
        <p className="site-menu__meta mono">
          <span>Index</span>
          <span>{current ? toSentenceCase(current.label) : "Ride Dynamics"}</span>
        </p>
        <nav aria-label="Mobile menu">
          <ol className="site-menu__links">
            {navItems.map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => close(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  <span className="mono" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {toSentenceCase(item.label)}
                </Link>
              </li>
            ))}
            {showOnlineStoreLink && (
              <li>
                <a href={onlineStoreUrl}>
                  <span className="mono" aria-hidden="true">
                    {String(navItems.length + 1).padStart(2, "0")}
                  </span>
                  {toSentenceCase(onlineStoreLabel)}
                </a>
              </li>
            )}
          </ol>
        </nav>
        <a className="site-menu__call" href={contactInfo.phoneHref}>
          <span className="mono">Call the workshop</span>
          {contactInfo.phone}
        </a>
      </div>
    </header>
  );
}
