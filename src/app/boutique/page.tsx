import type { Metadata } from "next";
import React from "react";
import { Clock, CreditCard, Mail, MapPin, Phone, Star } from "lucide-react";
import { BAKERY, OPENING_HOURS, REVIEWS } from "@/lib/bakery-data";

export const metadata: Metadata = {
  title: "La Boutique & Horaires",
  description:
    "Retrouvez la Boulangerie Pâtisserie François Bauzil au 9 Cours du Jeu du Mail à Mirepoix (09500). Horaires d'ouverture, téléphone, e-mail et itinéraire.",
  alternates: { canonical: "/boutique" },
};

export default function BoutiquePage() {
  return (
    <>
      {/* Artisan & History */}
      <section className="border-b border-[var(--color-hairline)] bg-parchment-grain">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 md:grid-cols-12 md:py-16">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-sage)]">
              Notre maison
            </p>
            <h1 className="mt-3 font-[var(--font-display)] text-4xl font-medium leading-[1.1] tracking-tight text-[var(--color-espresso)] sm:text-5xl">
              La boutique au cœur de Mirepoix
            </h1>
            <div className="mt-5 space-y-3 text-base leading-relaxed text-[var(--color-ink-soft)]">
              {BAKERY.story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-hairline)] bg-[var(--color-flour)] px-4 py-2 text-xs font-medium text-[var(--color-espresso)]">
              <Star
                className="h-3.5 w-3.5 fill-[var(--color-crust)] text-[var(--color-crust)]"
                aria-hidden="true"
              />
              <span>
                {BAKERY.rating.value}/5 sur {BAKERY.rating.count} avis clients
              </span>
            </div>
          </div>

          <div className="grid grid-cols-12 items-end gap-4 md:col-span-6">
            <div className="col-span-7 overflow-hidden rounded-[1.75rem] border border-[var(--color-espresso)]/10 shadow-[0_20px_50px_-24px_rgba(44,32,25,0.28)]">
              <img
                src="/images/francois-bauzil-artisan.jpg"
                alt="François Bauzil, artisan boulanger-pâtissier à Mirepoix"
                className="aspect-square w-full object-cover object-top"
              />
            </div>
            <div className="col-span-5 overflow-hidden rounded-[1.5rem] border border-[var(--color-espresso)]/10 bg-[var(--color-espresso)] p-2 shadow-sm">
              <img
                src="/images/devanture-bauzil.jpg"
                alt="Devanture de la Boulangerie Pâtisserie François Bauzil au 9 Cours du Jeu du Mail à Mirepoix"
                className="aspect-[4/3] w-full rounded-[1rem] object-cover"
              />
              <p className="mt-2 px-1 pb-1 text-center text-[11px] text-[var(--color-oat)]">
                9 Cours du Jeu du Mail
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hours + Contact + Google Maps */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Opening Hours */}
          <div className="rounded-3xl border border-[var(--color-hairline)] bg-white p-7 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2.5 text-[var(--color-crust)]">
              <Clock className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-[var(--font-display)] text-2xl font-medium text-[var(--color-espresso)]">
                Horaires d’ouverture
              </h2>
            </div>

            <dl className="mt-6 divide-y divide-[var(--color-hairline)] text-sm">
              {OPENING_HOURS.map((slot) => (
                <div
                  key={slot.day}
                  className="flex items-baseline justify-between gap-4 py-3"
                >
                  <dt
                    className={
                      slot.closed
                        ? "text-[var(--color-ink-soft)]"
                        : "font-medium text-[var(--color-espresso)]"
                    }
                  >
                    {slot.day}
                  </dt>
                  <dd className="text-right tabular-nums text-[var(--color-ink-soft)]">
                    {slot.closed ? (
                      <span className="rounded-full bg-[var(--color-parchment)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-ink-soft)]">
                        Fermé
                      </span>
                    ) : (
                      <span>
                        {slot.morning}
                        {slot.afternoon ? ` · ${slot.afternoon}` : ""}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex items-center gap-2.5 border-t border-[var(--color-hairline)] pt-5 text-sm text-[var(--color-ink-soft)]">
              <CreditCard className="h-4 w-4 text-[var(--color-sage)]" aria-hidden="true" />
              <span>Paiements acceptés : {BAKERY.payments.join(" & ")}</span>
            </div>
          </div>

          {/* Contact & Map */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="rounded-3xl border border-[var(--color-hairline)] bg-[var(--color-parchment)] p-7 sm:p-8">
              <h2 className="font-[var(--font-display)] text-2xl font-medium text-[var(--color-espresso)]">
                Coordonnées & accès
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <a
                  href={BAKERY.phoneHref}
                  className="flex items-center gap-3 rounded-2xl bg-[var(--color-espresso)] px-5 py-4 text-sm font-medium text-[var(--color-flour)] transition-colors hover:bg-[var(--color-cocoa)]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--color-wheat)]" aria-hidden="true" />
                  <span>{BAKERY.phoneDisplay}</span>
                </a>
                <a
                  href={BAKERY.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-[var(--color-espresso)]/20 bg-white px-5 py-4 text-sm font-medium text-[var(--color-espresso)] transition-colors hover:border-[var(--color-espresso)]/40"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--color-sage)]" aria-hidden="true" />
                  <span>Itinéraire Google Maps</span>
                </a>
              </div>

              <div className="mt-5 space-y-2 text-sm text-[var(--color-ink-soft)]">
                <p>
                  <strong className="font-medium text-[var(--color-espresso)]">
                    Adresse :
                  </strong>{" "}
                  {BAKERY.fullAddress}
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[var(--color-crust)]" aria-hidden="true" />
                  <a
                    href={BAKERY.emailHref}
                    className="underline decoration-[var(--color-hairline)] underline-offset-4 hover:text-[var(--color-espresso)]"
                  >
                    {BAKERY.email}
                  </a>
                </p>
                <p className="pt-1">
                  Actualités en direct sur{" "}
                  <a
                    href={BAKERY.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--color-espresso)] underline decoration-[var(--color-crust)] underline-offset-4 hover:text-[var(--color-crust)]"
                  >
                    la page Facebook de la boulangerie
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[var(--color-hairline)] bg-[var(--color-parchment)] shadow-sm">
              <iframe
                title="Localisation Google Maps de la Boulangerie Pâtisserie François Bauzil à Mirepoix"
                src={BAKERY.googleMapsEmbedUrl}
                width="100%"
                height="280"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full border-0"
              />
            </div>
          </div>
        </div>

        {/* Client reviews strip */}
        <div className="mt-16 border-t border-[var(--color-hairline)] pt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-crust)]">
            Témoignages
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-2xl font-medium text-[var(--color-espresso)] sm:text-3xl">
            Ils passent régulièrement en boutique
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REVIEWS.map((review) => (
              <blockquote
                key={review.author}
                className="flex flex-col rounded-2xl border border-[var(--color-hairline)] bg-white p-5"
              >
                <div className="mb-2.5 flex items-center gap-0.5 text-[var(--color-crust)]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                  « {review.text} »
                </p>
                <footer className="mt-4 text-xs font-semibold text-[var(--color-espresso)]">
                  {review.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
