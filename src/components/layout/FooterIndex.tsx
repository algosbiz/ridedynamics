"use client";

// The parts of the footer that depend on which page is open: the sheet
// index (every page, numbered like the "Sheet" field at the top of each
// page) and the "Sheet 04 of 07" field in the title block.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/navigation";
import { toSentenceCase } from "@/lib/text";

const pad = (n: number) => String(n).padStart(2, "0");

export function SheetIndex() {
  const pathname = usePathname();
  return (
    <ol className="sheet-index">
      {navItems.map((item, index) => {
        const current = pathname === item.href;
        return (
          <li key={item.href}>
            <Link href={item.href} aria-current={current ? "page" : undefined}>
              <span className="mono" aria-hidden="true">
                {pad(index + 1)}
              </span>
              <span className="sheet-index__name">
                {toSentenceCase(item.label)}
              </span>
              {current && (
                <span className="sheet-index__here mono" aria-hidden="true">
                  You are here
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export function SheetNumber() {
  const pathname = usePathname();
  const index = navItems.findIndex((item) => item.href === pathname);
  return (
    <>
      Sheet <b>{index >= 0 ? pad(index + 1) : "--"}</b> of {pad(navItems.length)}
    </>
  );
}
