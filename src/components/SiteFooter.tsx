import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { BAKERY } from "@/lib/bakery-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-espresso)]/10 bg-[var(--color-espresso)] pb-24 text-[var(--color-flour)] md:pb-12">
      <div className="mx-auto max-w-6xl px-5 pt-14 sm:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark className="h-9 w-9 text-[var(--color-wheat)]" />
              <div className="leading-tight">
                <p className="font-[var(--font-display)] text-xl font-medium tracking-tight text-[var(--color-flour)]">
                  {BAKERY.shortName}
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-oat)]/80">
                  Boulangerie · Pâtisserie · {BAKERY.city}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--color-oat)]/85">
              Pains façonnés avec soin, viennoiseries maison, pâtisseries et
              pause salée au cœur de Mirepoix.
            </p>
          </div>

          {/* Contact & Address */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-wheat)]">
              Nous trouver
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-oat)]/90">
              <li>
                <a
                  href={BAKERY.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-wheat)]" />
                  <span>{BAKERY.fullAddress}</span>
                </a>
              </li>
              <li>
                <a
                  href={BAKERY.phoneHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--color-wheat)]" />
                  <span>{BAKERY.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BAKERY.emailHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--color-wheat)]" />
                  <span className="break-all">{BAKERY.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Nav */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-wheat)]">
              Horaires
            </h2>
            <ul className="mt-4 space-y-1.5 text-sm text-[var(--color-oat)]/90">
              <li>Lun, Mar, Jeu, Ven, Sam</li>
              <li className="text-white">7h00 – 13h00 · 15h00 – 19h00</li>
              <li className="pt-1.5">Dimanche : 7h00 – 13h00</li>
              <li className="text-[var(--color-oat)]/65">Mercredi : fermé</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-[var(--color-oat)]/70 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BAKERY.name}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/pains" className="hover:text-white">
              Pains
            </Link>
            <Link href="/viennoiseries-patisseries" className="hover:text-white">
              Sucré & Salé
            </Link>
            <Link href="/boutique" className="hover:text-white">
              La Boutique
            </Link>
            <a
              href={BAKERY.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Facebook
            </a>
            <Link href="/mentions-legales" className="hover:text-white">
              Mentions légales
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
