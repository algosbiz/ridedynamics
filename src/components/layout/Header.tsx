"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { contactInfo } from "@/data/contact";
import {
  headerLinks,
  navItems,
  onlineStoreLabel,
  onlineStoreUrl,
  partsPages,
  showOnlineStoreLink,
} from "@/data/navigation";
import { toSentenceCase } from "@/lib/text";

// The bar along the top of every page.
//
//   - Wide screens: About · Services · Parts · Contact. "Parts" opens a
//     panel with the three brand pages, so the bar stays short.
//   - Below 1151px: a "Menu" button opens a full-screen menu.
//   - The bar tightens once the page is scrolled, slides away while
//     scrolling down and comes back on the way up or when tabbed into.
//   - A red line along its bottom edge follows the scroll, like the
//     travel gauge on wide screens.

const PHONE_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M6.6 2.8l2.6 3.4c.4.5.4 1.2 0 1.7L7.8 9.7a12.5 12.5 0 006.5 6.5l1.8-1.4c.5-.4 1.2-.4 1.7 0l3.4 2.6c.6.5.7 1.3.2 1.9l-1.5 1.9c-.6.7-1.5 1-2.4.8C10.4 20.6 3.4 13.6 2 6.5c-.2-.9.1-1.8.8-2.4l1.9-1.5c.6-.5 1.4-.4 1.9.2z" />
  </svg>
);

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [partsOpen, setPartsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const partsButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  const inParts = partsPages.some((page) => page.href === pathname);

  const closeMenu = (refocus = true) => {
    setMenuOpen(false);
    if (refocus) toggle.current?.focus();
  };

  // Close everything when the page changes. Adjusting state during render
  // (rather than in an effect) avoids a flash of the old state.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setPartsOpen(false);
  }

  // Scroll: hide on the way down, tighten after the top, and move the
  // red travel line. One listener, one write per frame.
  useEffect(() => {
    let previous = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      header.current?.style.setProperty(
        "--progress",
        max > 0 ? Math.min(y / max, 1).toFixed(4) : "0",
      );
      setCompact(y > 24);
      if (Math.abs(y - previous) > 4) {
        setHidden(y > previous && y > 160);
        previous = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // The Parts panel closes on Escape and on a click anywhere else.
  useEffect(() => {
    if (!partsOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPartsOpen(false);
      partsButton.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setPartsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [partsOpen]);

  // While the full-screen menu is open: lock the page, keep Tab inside
  // the menu and let Escape close it.
  useEffect(() => {
    if (!menuOpen) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu.current?.querySelector<HTMLElement>("a[href]")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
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
  }, [menuOpen]);

  // On a mouse, Parts also opens on hover, with a short delay on the way
  // out so the pointer can travel from the button into the panel.
  const hoverParts = (open: boolean) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setPartsOpen(open), open ? 60 : 220);
  };

  return (
    <header
      ref={header}
      className="site-header"
      data-hidden={hidden && !menuOpen && !partsOpen ? "" : undefined}
      data-compact={compact ? "" : undefined}
      data-open={menuOpen ? "" : undefined}
      onFocusCapture={() => setHidden(false)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setPartsOpen(false);
      }}
    >
      <div className="site-header__bar">
        <Link
          className="brand"
          href="/"
          aria-label="Ride Dynamics home"
          onClick={() => closeMenu(false)}
        >
          <span className="brand__coil" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="brand__word" aria-hidden="true">
            Ride Dynamics
          </span>
        </Link>

        <nav className="site-header__nav" aria-label="Main menu">
          <ul>
            {headerLinks.slice(0, 2).map((item) => (
              <li key={item.href}>
                <Link
                  className="nav-link"
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {toSentenceCase(item.label)}
                </Link>
              </li>
            ))}
            <li
              onPointerEnter={hoverParts(true)}
              onPointerLeave={hoverParts(false)}
            >
              <button
                ref={partsButton}
                type="button"
                className="nav-link nav-link--parts"
                aria-expanded={partsOpen}
                aria-controls="parts-panel"
                data-current={inParts ? "" : undefined}
                onClick={() => setPartsOpen((open) => !open)}
              >
                Parts
                <span className="nav-link__chevron" aria-hidden="true" />
              </button>
            </li>
            {headerLinks.slice(2).map((item) => (
              <li key={item.href}>
                <Link
                  className="nav-link"
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {toSentenceCase(item.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a className="book" href={contactInfo.phoneHref}>
          <span className="book__pulse" aria-hidden="true" />
          <span className="book__label">Book in</span>
          <span className="book__phone">{contactInfo.phone}</span>
          <span className="book__icon">{PHONE_ICON}</span>
          <span className="sr-only">Call {contactInfo.phone}</span>
        </a>

        <button
          ref={toggle}
          className="site-header__toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
        >
          <span className="label">{menuOpen ? "Close" : "Menu"}</span>
          <span className="site-header__burger" aria-hidden="true" />
        </button>

        <span className="site-header__travel" aria-hidden="true" />
      </div>

      {/* Parts panel (wide screens) */}
      <div
        id="parts-panel"
        className="parts-panel"
        data-open={partsOpen ? "" : undefined}
        inert={!partsOpen}
        onPointerEnter={hoverParts(true)}
        onPointerLeave={hoverParts(false)}
      >
        <div className="parts-panel__inner">
          <div className="parts-panel__intro">
            <p className="mono">Parts · 3 brands</p>
            <p>Stocked and fitted by Ride Dynamics at the Yatala workshop.</p>
            <Link className="link" href="/services">
              Fitting and servicing
            </Link>
          </div>
          <ul className="parts-panel__list">
            {partsPages.map((page, index) => (
              <li key={page.href}>
                <Link
                  className="part-link"
                  href={page.href}
                  aria-current={pathname === page.href ? "page" : undefined}
                  onClick={() => setPartsOpen(false)}
                >
                  <span className="part-link__window">
                    <Image
                      {...page.modelFallback}
                      alt=""
                      sizes="96px"
                    />
                  </span>
                  <span className="part-link__text">
                    <span className="part-link__head mono">
                      <span>{"ABC"[index]}</span>
                      {page.brand}
                    </span>
                    <span className="part-link__title">{page.title}</span>
                    <span className="part-link__fact">{page.fact}</span>
                  </span>
                  <span className="part-link__arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Full-screen menu (below 1151px) */}
      <div
        ref={menu}
        id="menu"
        className="site-menu"
        data-lenis-prevent
        hidden={!menuOpen}
        role={menuOpen ? "dialog" : undefined}
        aria-modal={menuOpen ? true : undefined}
        aria-label="Main menu"
      >
        <nav aria-label="Mobile menu">
          <ol className="site-menu__links">
            {[navItems[0], ...headerLinks].map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => closeMenu(false)}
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
                    {String(headerLinks.length + 2).padStart(2, "0")}
                  </span>
                  {toSentenceCase(onlineStoreLabel)}
                </a>
              </li>
            )}
          </ol>
          <p className="site-menu__label mono">Parts</p>
          <ul className="site-menu__parts">
            {partsPages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  onClick={() => closeMenu(false)}
                  aria-current={pathname === page.href ? "page" : undefined}
                >
                  <span className="site-menu__part-window">
                    <Image {...page.modelFallback} alt="" sizes="64px" />
                  </span>
                  <span>
                    <span className="mono">{page.brand}</span>
                    <span className="site-menu__part-title">{page.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a className="site-menu__call" href={contactInfo.phoneHref}>
          <span className="mono">Book in · call the workshop</span>
          {contactInfo.phone}
        </a>
      </div>
    </header>
  );
}
