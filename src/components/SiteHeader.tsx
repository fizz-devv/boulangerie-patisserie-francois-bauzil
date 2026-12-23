"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { BAKERY } from "@/lib/bakery-data";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/pains", label: "Pains" },
  { href: "/viennoiseries-patisseries", label: "Sucré & Salé" },
  { href: "/boutique", label: "La Boutique" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-hairline)] bg-[var(--color-flour)]/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-[var(--color-espresso)]"
          onClick={() => setOpen(false)}
        >
          <BrandMark className="h-9 w-9 text-[var(--color-crust)] transition-transform duration-300 group-hover:scale-105" />
          <div className="leading-tight">
            <span className="block font-[var(--font-display)] text-lg font-medium tracking-tight text-[var(--color-espresso)] sm:text-xl">
              {BAKERY.shortName}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-ink-soft)]">
              Boulangerie · {BAKERY.city}
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Navigation principale">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  active
                    ? "text-[var(--color-espresso)]"
                    : "text-[var(--color-ink-soft)] hover:text-[var(--color-espresso)]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[var(--color-crust)] transition-all duration-300 ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={BAKERY.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-espresso)] px-4 py-2 text-xs font-medium tracking-wide text-[var(--color-flour)] transition-colors hover:bg-[var(--color-cocoa)]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{BAKERY.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-hairline)] text-[var(--color-espresso)] transition-colors hover:bg-[var(--color-parchment)] md:hidden"
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {open && (
        <div className="border-t border-[var(--color-hairline)] bg-[var(--color-flour)] px-5 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    active
                      ? "bg-[var(--color-parchment)] text-[var(--color-espresso)]"
                      : "text-[var(--color-ink-soft)] hover:bg-[var(--color-parchment)]/60"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-[var(--color-hairline)] pt-4 text-xs text-[var(--color-ink-soft)]">
            <p>{BAKERY.fullAddress}</p>
            <p className="mt-1">Ouvert le dimanche matin · Fermé le mercredi</p>
          </div>
        </div>
      )}
    </header>
  );
}
