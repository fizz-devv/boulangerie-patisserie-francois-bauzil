import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BAKERY, BREADS } from "@/lib/bakery-data";

export const metadata: Metadata = {
  title: "Nos Pains",
  description:
    "Découvrez les pains artisanaux de la Boulangerie Pâtisserie François Bauzil à Mirepoix : baguette de tradition, L'Ariégeois, Couronne, complet, seigle, céréales, Nordik et meule rustique.",
  alternates: { canonical: "/pains" },
};

export default function PainsPage() {
  const classiques = BREADS.filter((b) => b.category === "classique");
  const specialites = BREADS.filter((b) => b.category === "specialite");

  return (
    <>
      <section className="border-b border-[var(--color-hairline)] bg-parchment-grain">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 md:grid-cols-12 md:py-16">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-sage)]">
              Le fournil
            </p>
            <h1 className="mt-3 font-[var(--font-display)] text-4xl font-medium leading-[1.1] tracking-tight text-[var(--color-espresso)] sm:text-5xl">
              Nos pains de tous les jours et spécialités
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--color-ink-soft)]">
              Une gamme équilibrée cuite chaque jour sur place, des baguettes de
              tradition dorées aux grandes boules ariégeoises à partager.
            </p>
          </div>
          <div className="md:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-[var(--color-espresso)]/10 shadow-[0_20px_50px_-22px_rgba(44,32,25,0.28)]">
              <img
                src="/images/pains-etageres-bauzil.jpg"
                alt="Couronne, L'Ariégeois, Gros Ariégeois, Pain complet et Baguette de tradition en boutique"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Classiques du fournil */}
          <div className="lg:col-span-6">
            <h2 className="font-[var(--font-display)] text-2xl font-medium text-[var(--color-espresso)] sm:text-3xl">
              Les grands classiques
            </h2>
            <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
              Formats du quotidien et pains de table façonnés au fournil.
            </p>
            <div className="mt-7 divide-y divide-[var(--color-hairline)] border-y border-[var(--color-hairline)]">
              {classiques.map((bread) => (
                <div key={bread.name} className="py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-[var(--font-display)] text-xl font-medium text-[var(--color-espresso)]">
                      {bread.name}
                    </h3>
                    {bread.weight && (
                      <span className="shrink-0 rounded-full bg-[var(--color-parchment)] px-3 py-0.5 text-xs font-semibold text-[var(--color-crust)]">
                        {bread.weight}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                    {bread.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Pains de caractère */}
          <div className="lg:col-span-6">
            <h2 className="font-[var(--font-display)] text-2xl font-medium text-[var(--color-espresso)] sm:text-3xl">
              Pains spéciaux & rustiques
            </h2>
            <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
              Farines de caractère, graines et recettes de tradition.
            </p>
            <div className="mt-7 divide-y divide-[var(--color-hairline)] border-y border-[var(--color-hairline)]">
              {specialites.map((bread) => (
                <div key={bread.name} className="py-5">
                  <h3 className="font-[var(--font-display)] text-xl font-medium text-[var(--color-espresso)]">
                    {bread.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                    {bread.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Duo */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-[var(--color-hairline)] bg-[var(--color-parchment)]">
            <img
              src="/images/pains-levain-graines.jpg"
              alt="Miches rustiques et pains aux graines entourés d'épis de blé"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-3xl border border-[var(--color-hairline)] bg-[var(--color-parchment)]">
            <img
              src="/images/miche-farinee.jpg"
              alt="Boule de pain artisanal généreusement farinée"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>

        {/* Compact CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[var(--color-sage-soft)] px-7 py-6 sm:flex-row sm:items-center">
          <p className="text-sm text-[var(--color-espresso)]">
            Une commande de pain pour un repas ou un événement à Mirepoix ?
            Appelez directement la boutique au{" "}
            <a href={BAKERY.phoneHref} className="font-semibold underline underline-offset-4">
              {BAKERY.phoneDisplay}
            </a>
            .
          </p>
          <Link
            href="/viennoiseries-patisseries"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--color-espresso)] hover:text-[var(--color-crust)]"
          >
            Sucré & Salé
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
