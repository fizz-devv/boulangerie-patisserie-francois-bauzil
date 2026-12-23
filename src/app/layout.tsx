import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { BAKERY, SITE_URL } from "@/lib/bakery-data";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#2c2019",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BAKERY.name} — Artisan boulanger-pâtissier à Mirepoix`,
    template: `%s | ${BAKERY.name}`,
  },
  description:
    "Boulangerie-pâtisserie artisanale au 9 Cours du Jeu du Mail à Mirepoix (09500). Pains façonnés avec soin, viennoiseries maison, pâtisseries et pause salée. Ouvert le dimanche matin.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: BAKERY.name,
    title: `${BAKERY.name} — Mirepoix`,
    description:
      "Pains de caractère, viennoiseries pur beurre, pâtisseries fines et snacking frais au 9 Cours du Jeu du Mail à Mirepoix.",
    images: [
      {
        url: "/images/pains-etageres-bauzil.jpg",
        width: 1920,
        height: 1484,
        alt: "Pains artisanaux de la Boulangerie Pâtisserie François Bauzil à Mirepoix",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BAKERY.name} — Mirepoix`,
    description:
      "Artisan boulanger-pâtissier au 9 Cours du Jeu du Mail, 09500 Mirepoix.",
    images: ["/images/pains-etageres-bauzil.jpg"],
  },
};

const bakeryJsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: BAKERY.name,
  image: [
    `${SITE_URL}/images/pains-etageres-bauzil.jpg`,
    `${SITE_URL}/images/francois-bauzil-artisan.jpg`,
    `${SITE_URL}/images/comptoir-boutique-bauzil.jpg`,
  ],
  url: SITE_URL,
  telephone: "+33534031293",
  email: BAKERY.email,
  priceRange: "€",
  servesCuisine: "Boulangerie-pâtisserie française",
  paymentAccepted: "Cash, Credit Card",
  sameAs: [BAKERY.facebookUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: BAKERY.street,
    addressLocality: BAKERY.city,
    postalCode: BAKERY.postalCode,
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BAKERY.coords.lat,
    longitude: BAKERY.coords.lng,
  },
  hasMap: BAKERY.googleMapsSearchUrl,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BAKERY.rating.numeric,
    reviewCount: BAKERY.rating.count,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Thursday", "Friday", "Saturday"],
      opens: "07:00",
      closes: "13:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Thursday", "Friday", "Saturday"],
      opens: "15:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "07:00",
      closes: "13:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-[var(--color-flour)] text-[var(--color-espresso)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(bakeryJsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
