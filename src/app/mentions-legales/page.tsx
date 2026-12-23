import type { Metadata } from "next";
import React from "react";
import { BAKERY } from "@/lib/bakery-data";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales de ${BAKERY.name} à Mirepoix.`,
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-crust)]">
        Informations
      </p>
      <h1 className="mt-2 font-[var(--font-display)] text-4xl font-medium tracking-tight text-[var(--color-espresso)]">
        Mentions légales
      </h1>

      <div className="mt-10 divide-y divide-[var(--color-hairline)] border-y border-[var(--color-hairline)] text-sm leading-relaxed text-[var(--color-ink-soft)]">
        <div className="py-6">
          <h2 className="font-[var(--font-display)] text-xl font-medium text-[var(--color-espresso)]">
            Éditeur
          </h2>
          <p className="mt-2">
            <strong className="text-[var(--color-espresso)]">{BAKERY.name}</strong>
            <br />
            Raison sociale : {BAKERY.legalName}
            <br />
            Forme juridique : {BAKERY.legal.form}
            <br />
            Adresse : {BAKERY.fullAddress}
            <br />
            Téléphone :{" "}
            <a href={BAKERY.phoneHref} className="underline underline-offset-4">
              {BAKERY.phoneDisplay}
            </a>
            <br />
            E-mail :{" "}
            <a href={BAKERY.emailHref} className="underline underline-offset-4">
              {BAKERY.email}
            </a>
          </p>
        </div>

        <div className="py-6">
          <h2 className="font-[var(--font-display)] text-xl font-medium text-[var(--color-espresso)]">
            Immatriculation
          </h2>
          <p className="mt-2">
            SIREN : {BAKERY.legal.siren}
            <br />
            SIRET : {BAKERY.legal.siret}
            <br />
            Registre : {BAKERY.legal.rcs}
            <br />
            Code APE / NAF : {BAKERY.legal.naf}
            <br />
            Création : {BAKERY.legal.founded}
          </p>
        </div>

        <div className="py-6">
          <h2 className="font-[var(--font-display)] text-xl font-medium text-[var(--color-espresso)]">
            Hébergement & données personnelles
          </h2>
          <p className="mt-2">
            Ce site vitrine est hébergé par Vercel Inc. (440 N Barranca Ave
            #4133, Covina, CA 91723, États-Unis). Il ne dépose aucun cookie
            publicitaire ni traceur tiers.
          </p>
        </div>
      </div>
    </section>
  );
}
