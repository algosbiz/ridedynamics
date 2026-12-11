// Scroll motion for the whole site, driven by data attributes in the page
// markup. This module is never part of the first download: MotionDirector
// imports it once the fonts are ready, and only for visitors who have not
// asked for reduced motion. Without it every page is complete and static.
//
// Attributes understood:
//   data-spring="compress"  display type that compresses (narrows) as its
//                           section scrolls away, after rebounding into
//                           place on load like a spring settling
//   data-spring="expand"    display type that springs out to full width
//                           when it scrolls into view
//   data-shock              the CSS shock absorber; in the home hero (and
//                           in a [data-spring-group], the footer) it
//                           compresses together with the display type
//   data-reveal             a section opening (its heading) fades and rises
//                           in once; content inside sections stays still
//   data-work-order         the tick boxes are ticked off one by one
//   data-dim                a dimension line that draws itself out
//
// The travel gauge on the right edge (.travel) follows the scroll.

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initSmoothScroll } from "@/lib/smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

const EASE = "power4.out";
const SPRING = "elastic.out(1, 0.36)";

// Width axis of Archivo: 125% is the widest it goes.
const WIDE = 125;
const NARROW = 66;


const belowFold = (el: Element) =>
  el.getBoundingClientRect().top > window.innerHeight * 0.92;

// A spring keeps two kinds of compression and shows the larger one: the
// load rebound (played once) and the scroll squeeze (scrubbed).
// Shortens the shock by 46% of its length at full compression, using
// transforms only (see .shock in sheet.css).
function compressShock(shock: HTMLElement, c: number) {
  const dx = shock.offsetWidth * 0.46 * c;
  const rod = shock.querySelector<HTMLElement>(".shock__rod");
  const coils = shock.querySelector<HTMLElement>(".shock__coils");
  shock.style.setProperty("--dx", `${dx.toFixed(1)}px`);
  if (rod?.offsetWidth) shock.style.setProperty("--sr", ((rod.offsetWidth - dx) / rod.offsetWidth).toFixed(4));
  if (coils?.offsetWidth) shock.style.setProperty("--sx", ((coils.offsetWidth - dx) / coils.offsetWidth).toFixed(4));
}

function makeSpring(
  text: HTMLElement | null,
  shock: HTMLElement | null,
  state: { load: number; scroll: number },
) {
  return () => {
    const c = Math.max(state.load, state.scroll);
    if (text) text.style.setProperty("--wdth", `${WIDE - (WIDE - NARROW) * Math.max(c, 0)}%`);
    if (shock) compressShock(shock, Math.max(c, -0.03));
  };
}

function compressSprings(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-spring="compress"]').forEach((text) => {
    const section = text.closest("section") ?? text;
    const shock = section.querySelector<HTMLElement>("[data-shock]");
    const state = { load: 0.85, scroll: 0 };
    const apply = makeSpring(text, shock, state);
    apply();

    gsap.to(state, {
      load: 0,
      duration: 1.9,
      delay: 0.15,
      ease: SPRING,
      onUpdate: apply,
    });

    gsap.to(state, {
      scroll: 0.75,
      ease: "none",
      onUpdate: apply,
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
      },
    });
  });
}

function expandSprings(scope: ParentNode) {
  scope.querySelectorAll<HTMLElement>('[data-spring="expand"]').forEach((text) => {
    // A shock in the same group (the footer) compresses with the text.
    const shock =
      text.closest("[data-spring-group]")?.querySelector<HTMLElement>("[data-shock]") ?? null;
    const state = { load: 0, scroll: 0 };
    const apply = makeSpring(text, shock, state);
    const squeezed = 0.7;
    if (belowFold(text)) {
      state.load = squeezed;
      apply();
    }
    ScrollTrigger.create({
      trigger: text,
      start: "top 88%",
      onEnter: () =>
        gsap.fromTo(
          state,
          { load: squeezed },
          { load: 0, duration: 1.6, ease: SPRING, onUpdate: apply, overwrite: true },
        ),
      onLeaveBack: () => {
        gsap.killTweensOf(state);
        state.load = squeezed;
        apply();
      },
    });
  });
}

function reveals(root: HTMLElement) {
  const items = gsap.utils
    .toArray<HTMLElement>("[data-reveal]", root)
    .filter(belowFold);
  if (!items.length) return;
  // opacity, not visibility: a heading waiting to fade in must still be
  // in the accessibility tree (and the heading order) for screen readers.
  gsap.set(items, { opacity: 0, y: 32 });
  ScrollTrigger.batch(items, {
    start: "top 90%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.09,
        ease: EASE,
        overwrite: true,
        clearProps: "transform",
      }),
  });
}

function workOrders(root: HTMLElement) {
  const lists = root.querySelectorAll<HTMLElement>("[data-work-order]");
  lists.forEach((list) => {
    list.setAttribute("data-armed", "");
    const jobs = gsap.utils.toArray<HTMLElement>(".work-order__job", list);
    ScrollTrigger.batch(jobs, {
      start: "top 78%",
      once: true,
      onEnter: (batch) =>
        batch.forEach((job, index) =>
          gsap.delayedCall(index * 0.16, () => job.classList.add("is-done")),
        ),
    });
  });
  return () =>
    lists.forEach((list) => {
      list.removeAttribute("data-armed");
      list
        .querySelectorAll(".is-done")
        .forEach((job) => job.classList.remove("is-done"));
    });
}

function dimensionLines(root: HTMLElement) {
  gsap.utils.toArray<HTMLElement>("[data-dim]", root).forEach((line) => {
    gsap.from(line, {
      scaleX: 0,
      duration: 1.2,
      ease: EASE,
      scrollTrigger: { trigger: line, start: "top 92%", once: true },
    });
  });
}

function travelGauge() {
  const gauge = document.querySelector<HTMLElement>(".travel");
  const value = gauge?.querySelector<HTMLElement>("[data-travel-value]");
  if (!gauge || !value) return;
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      gauge.style.setProperty("--travel", self.progress.toFixed(4));
      value.textContent = String(Math.round(self.progress * 100));
    },
  });
  return () => {
    gauge.style.removeProperty("--travel");
    value.textContent = "0";
  };
}

function serviceSeal(root: HTMLElement) {
  const ring = root.querySelector<HTMLElement>(".services-seal__ring");
  if (!ring) return;
  gsap.fromTo(
    ring,
    { "--seal": "0deg" },
    {
      "--seal": "360deg",
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.8 },
    },
  );
}

export function initMotion(root: HTMLElement): () => void {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const cleanups: (() => void)[] = [initSmoothScroll()];

    compressSprings(root);
    expandSprings(root);
    // The footer sits outside <main> but springs too.
    const footer = document.querySelector(".site-footer");
    if (footer) expandSprings(footer);
    reveals(root);
    dimensionLines(root);
    serviceSeal(root);
    const undoOrders = workOrders(root);
    const undoGauge = travelGauge();
    if (undoOrders) cleanups.push(undoOrders);
    if (undoGauge) cleanups.push(undoGauge);

    // Late images can move things down; measure again once they are in.
    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState !== "complete") {
      window.addEventListener("load", refresh, { once: true });
      cleanups.push(() => window.removeEventListener("load", refresh));
    }

    return () => {
      cleanups.forEach((fn) => fn());
      document
        .querySelectorAll<HTMLElement>("[data-spring], [data-shock]")
        .forEach((el) => {
          el.style.removeProperty("--wdth");
          for (const prop of ["--dx", "--sr", "--sx"]) el.style.removeProperty(prop);
        });
    };
  });

  return () => mm.revert();
}
