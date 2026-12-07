import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import "../components.css";
import { isLocale, locales, ogLocales, siteUrl, type Locale } from "@/i18n/config";
import { ui } from "@/i18n/ui";

// Seules /en et /fr existent : toute autre langue renvoie une 404
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const t = ui[locale].meta;

  return {
    metadataBase: new URL(siteUrl),
    title: t.title,
    description: t.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        fr: "/fr",
        "x-default": "/en",
      },
    },
    icons: {
      icon: [{ url: "/images/vincent-avatar.png", type: "image/png" }],
      apple: "/images/vincent-avatar.png",
    },
    openGraph: {
      title: t.title,
      description: t.ogDescription,
      url: `${siteUrl}/${locale}`,
      siteName: "Vincent LUFUTU",
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      type: "website",
      images: [{ url: "/images/vincent-hero.png", width: 1200, height: 630, alt: t.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.title,
      description: t.ogDescription,
      images: ["/images/vincent-hero.png"],
    },
    other: { "theme-color": "#b9b9b9" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Manrope:wght@500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
