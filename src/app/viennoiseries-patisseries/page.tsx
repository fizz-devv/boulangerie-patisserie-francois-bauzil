import type { Metadata } from "next";
import React from "react";
import { BAKERY, PATISSERIES, SNACKING, VIENNOISERIES } from "@/lib/bakery-data";

export const metadata: Metadata = {
  title: "Sucré & Salé",
  description:
    "Viennoiseries pur beurre, pâtisseries fines, gâteaux à partager, sandwichs frais et pizzas à la part à la Boulangerie Pâtisserie François Bauzil à Mirepoix.",
  alternates: { canonical: "/viennoiseries-patisseries" },
};

export default function SucreSalePage() {
  return (
    <>
      <section className="border-b border-[var(--color-hairline)] bg-parchment-grain">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-crust)]">
            Vitrine & pause gourmande
          </p>
          <h1 className="mt-3 max-w-2xl font-[var(--font-display)] text-4xl font-medium leading-[1.1] tracking-tight text-[var(--color-espresso)] sm:text-5xl">
            Viennoiseries maison, pâtisseries & snacking
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-ink-soft)]">
            Des douceurs du petit-déjeuner aux desserts de fête, sans oublier
            une offre salée fraîche pour le déjeuner à Mirepoix.
          </p>
        </div>
      </section>

      {/* Viennoiseries */}
      <section id="viennoiseries" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-sage)]">
              Le matin
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-medium text-[var(--color-espresso)]">
              Viennoiseries maison
            </h2>
            <div className="mt-6 divide-y divide-[var(--color-hairline)] border-y border-[var(--color-hairline)]">
              {VIENNOISERIES.map((item) => (
                <div key={item.name} className="py-4">
                  <h3 className="font-[var(--font-display)] text-xl font-medium text-[var(--color-espresso)]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[var(--color-hairline)] sm:col-span-2">
              <img
                src="/images/croissants-artisanaux.jpg"
                alt="Croissants dorés saupoudrés de sucre sur ardoise"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-3xl border border-[var(--color-hairline)] sm:col-span-2">
              <img
                src="/images/croissants-plateau.jpg"
                alt="Croissants pur beurre fraîchement sortis du four"
                className="aspect-[16/9] w-full object-cover object-bottom"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pâtisseries */}
      <section
        id="patisseries"
        className="border-y border-[var(--color-hairline)] bg-parchment-grain"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
            <div className="order-2 grid grid-cols-2 gap-4 md:order-1 md:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[var(--color-hairline)] bg-white">
                <img
                  src="/images/tarte-citron-meringuee.jpg"
                  alt="Tarte citron meringuée artisanale"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div className="mt-6 overflow-hidden rounded-3xl border border-[var(--color-hairline)] bg-white">
                <img
                  src="/images/gateau-chocolat.jpg"
                  alt="Gâteau au chocolat ganache à partager"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </div>

            <div className="order-1 md:order-2 md:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-crust)]">
                L’après-midi & les fêtes
              </p>
              <h2 className="mt-2 font-[var(--font-display)] text-3xl font-medium text-[var(--color-espresso)]">
                Pâtisseries & gâteaux
              </h2>
              <div className="mt-6 divide-y divide-[var(--color-hairline)] border-y border-[var(--color-hairline)]">
                {PATISSERIES.map((item) => (
                  <div key={item.name} className="py-4">
                    <h3 className="font-[var(--font-display)] text-xl font-medium text-[var(--color-espresso)]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm text-[var(--color-ink-soft)]">
                Pour un gâteau à partager ou une commande particulière, passez
                en boutique ou appelez le{" "}
                <a
                  href={BAKERY.phoneHref}
                  className="font-semibold text-[var(--color-espresso)] underline underline-offset-4"
                >
                  {BAKERY.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Snacking / Pause salée */}
      <section id="snacking" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-sage)]">
              À midi
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-medium text-[var(--color-espresso)]">
              La pause salée
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--color-ink-soft)]">
              Des préparations pratiques à emporter, réalisées sur place avec le
              pain de la maison.
            </p>
            <div className="mt-6 divide-y divide-[var(--color-hairline)] border-y border-[var(--color-hairline)]">
              {SNACKING.map((item) => (
                <div key={item.name} className="py-4">
                  <h3 className="font-[var(--font-display)] text-xl font-medium text-[var(--color-espresso)]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border border-[var(--color-espresso)]/10 bg-[var(--color-parchment)] shadow-[0_20px_50px_-24px_rgba(44,32,25,0.28)]">
              <img
                src="/images/comptoir-boutique-bauzil.jpg"
                alt="Comptoir de la Boulangerie Pâtisserie François Bauzil avec sandwichs, pizzas, pâtisseries et viennoiseries"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
