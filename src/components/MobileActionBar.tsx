import React from "react";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { BAKERY } from "@/lib/bakery-data";

export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--color-espresso)]/12 bg-[var(--color-flour)]/95 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_28px_rgba(44,32,25,0.08)] backdrop-blur-md md:hidden"
      role="navigation"
      aria-label="Actions rapides"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={BAKERY.phoneHref}
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-[var(--color-espresso)] px-2 py-2.5 text-[11px] font-medium text-[var(--color-flour)] active:scale-[0.98]"
        >
          <Phone className="h-4 w-4 text-[var(--color-wheat)]" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <a
          href={BAKERY.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-parchment)] px-2 py-2.5 text-[11px] font-medium text-[var(--color-espresso)] active:scale-[0.98]"
        >
          <MapPin className="h-4 w-4 text-[var(--color-sage)]" aria-hidden="true" />
          <span>Itinéraire</span>
        </a>
        <Link
          href="/boutique"
          className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[var(--color-hairline)] bg-white px-2 py-2.5 text-[11px] font-medium text-[var(--color-espresso)] active:scale-[0.98]"
        >
          <Clock className="h-4 w-4 text-[var(--color-crust)]" aria-hidden="true" />
          <span>Horaires</span>
        </Link>
      </div>
    </div>
  );
}
