import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Star } from "lucide-react";
import { BAKERY, REVIEWS } from "@/lib/bakery-data";

const PILLARS = [
  {
    href: "/pains",
    label: "Fournil",
    title: "Pains façonnés avec soin",
    description:
      "Baguette de tradition, L’Ariégeois, couronne, pain complet, seigle, céréales ou meule rustique.",
    image: "/images/pains-levain-graines.jpg",
    alt: "Pains artisanaux aux graines et farine de blé",
    cta: "Voir les pains",
  },
  {
    href: "/viennoiseries-patisseries#viennoiseries",
    label: "Pur beurre",
    title: "Viennoiseries maison",
    description:
      "Croissants au beurre, chocolatines, chaussons aux pommes, brioches et pains aux raisins.",
    image: "/images/croissants-artisanaux.jpg",
    alt: "Croissants artisanaux dorés saupoudrés de sucre",
    cta: "Découvrir",
  },
  {
    href: "/viennoiseries-patisseries#patisseries",
    label: "Vitrine",
    title: "Pâtisseries & pause salée",
    description:
      "Mille-feuilles, tartelettes, gâteaux à partager, sandwichs frais et pizzas à la part.",
    image: "/images/tarte-citron-meringuee.jpg",
    alt: "Tarte meringuée artisanale sur marbre",
    cta: "Explorer",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* Editorial Split Hero */}
      <section className="relative border-b border-[var(--color-hairline)] bg-parchment-grain">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 md:min-h-[600px] md:grid-cols-12 md:gap-12 md:py-16">
          <div className="md:col-span-6 lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-sage)]">
              <span className="h-[1.5px] w-6 bg-[var(--color-sage)]" aria-hidden="true" />
              Mirepoix · Ariège
            </p>
            <h1 className="mt-5 font-[var(--font-display)] text-4xl font-medium leading-[1.08] tracking-tight text-[var(--color-espresso)] sm:text-5xl lg:text-[3.35rem]">
              Le goût du vrai pain, chaque matin au Cours du Jeu du Mail.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--color-ink-soft)]">
              Artisan boulanger-pâtissier depuis 2019 à Mirepoix. Pains de
              caractère, viennoiseries maison, pâtisseries et snacking préparés
              avec des matières premières rigoureusement choisies.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/pains"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-espresso)] px-6 py-3 text-sm font-medium text-[var(--color-flour)] transition-colors hover:bg-[var(--color-cocoa)]"
              >
                <span>Découvrir nos pains</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={BAKERY.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-espresso)]/25 bg-[var(--color-flour)] px-5 py-3 text-sm font-medium text-[var(--color-espresso)] transition-colors hover:border-[var(--color-espresso)]/50 hover:bg-white"
              >
                <MapPin className="h-4 w-4 text-[var(--color-sage)]" aria-hidden="true" />
                <span>Nous trouver</span>
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--color-hairline)] pt-5 text-xs text-[var(--color-ink-soft)]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-espresso)]">
                <Star
                  className="h-3.5 w-3.5 fill-[var(--color-crust)] text-[var(--color-crust)]"
                  aria-hidden="true"
                />
                {BAKERY.rating.value}/5 ({BAKERY.rating.count} avis)
              </span>
              <span>Ouvert le dimanche matin</span>
              <span>Fermé le mercredi</span>
            </div>
          </div>

          <div className="md:col-span-6 lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2rem] border border-[var(--color-espresso)]/10 bg-[var(--color-espresso)] shadow-[0_24px_60px_-20px_rgba(44,32,25,0.28)]">
              <img
                src="/images/pains-etageres-bauzil.jpg"
                alt="Étagères de pains artisanaux à la Boulangerie Pâtisserie François Bauzil : Couronne, L'Ariégeois, Gros Ariégeois, Pain complet et Baguette de tradition"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
              <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[var(--color-espresso)] px-5 py-3 text-xs text-[var(--color-oat)]">
                <span>L’Ariégeois · Couronne · Baguette de tradition</span>
                <span className="shrink-0 text-[var(--color-wheat)]">
                  9 Cours du Jeu du Mail
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Craft Pillars */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-crust)]">
              Au quotidien
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-medium tracking-tight text-[var(--color-espresso)] sm:text-4xl">
              Du fournil à la vitrine
            </h2>
          </div>
          <Link
            href="/viennoiseries-patisseries"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-espresso)] underline decoration-[var(--color-crust)] underline-offset-4 transition-colors hover:text-[var(--color-crust)]"
          >
            Voir toute la boutique
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <Link
              key={pillar.href}
              href={pillar.href}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--color-hairline)] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(44,32,25,0.22)]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[var(--color-parchment)]">
                <img
                  src={pillar.image}
                  alt={pillar.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-sage)]">
                  {pillar.label}
                </span>
                <h3 className="mt-2 font-[var(--font-display)] text-2xl font-medium text-[var(--color-espresso)]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                  {pillar.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-crust)]">
                  {pillar.cta}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Artisan Story Band + Client Reviews */}
      <section className="border-y border-[var(--color-hairline)] bg-parchment-grain">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
          <div className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-[2rem] border border-[var(--color-espresso)]/10 bg-[var(--color-espresso)] shadow-[0_20px_50px_-20px_rgba(44,32,25,0.28)]">
                <img
                  src="/images/francois-bauzil-artisan.jpg"
                  alt="François Bauzil derrière le comptoir de sa boulangerie-pâtisserie à Mirepoix"
                  className="aspect-square w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-sage)]">
                L’artisan
              </p>
              <h2 className="mt-3 font-[var(--font-display)] text-3xl font-medium leading-tight tracking-tight text-[var(--color-espresso)] sm:text-4xl">
                François Bauzil, une passion ariégeoise
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[var(--color-ink-soft)]">
                {BAKERY.story.paragraphs[0]} {BAKERY.story.paragraphs[2]}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {REVIEWS.slice(0, 2).map((review) => (
                  <blockquote
                    key={review.author}
                    className="rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-flour)] p-5"
                  >
                    <div className="mb-2 flex items-center gap-0.5 text-[var(--color-crust)]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--color-espresso)]">
                      « {review.text} »
                    </p>
                    <footer className="mt-3 text-xs font-medium text-[var(--color-ink-soft)]">
                      — {review.author}
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/boutique"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-espresso)] underline decoration-[var(--color-crust)] underline-offset-4 hover:text-[var(--color-crust)]"
                >
                  Horaires, accès & histoire de la boutique
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Practical Strip */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-[var(--color-espresso)] px-7 py-9 text-[var(--color-flour)] md:flex-row md:items-center md:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-wheat)]">
              Passer en boutique
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-2xl font-medium sm:text-3xl">
              {BAKERY.fullAddress}
            </h2>
            <p className="mt-2 text-sm text-[var(--color-oat)]/85">
              Lun, Mar, Jeu, Ven, Sam : 7h00–13h00 & 15h00–19h00 · Dim :
              7h00–13h00 · Mer : fermé
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={BAKERY.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-wheat)] px-5 py-3 text-sm font-semibold text-[var(--color-espresso)] transition-colors hover:bg-[#e1b16e]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{BAKERY.phoneDisplay}</span>
            </a>
            <a
              href={BAKERY.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <MapPin className="h-4 w-4 text-[var(--color-wheat)]" aria-hidden="true" />
              <span>Itinéraire</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
