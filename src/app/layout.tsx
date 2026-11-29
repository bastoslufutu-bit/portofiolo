import type { Metadata } from "next";
import "./globals.css";
import "./components.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vincentlufutu.netlify.app"),
  title: "Vincent LUFUTU — Ingénieur & Entrepreneur Digital",
  description:
    "Portfolio de Vincent LUFUTU, ingénieur en computer engineering : entrepreneur digital, builder full-stack et créateur technologique IA. Projets, services, expertise et prise de rendez-vous.",
  icons: {
    icon: [
      { url: "/images/vincent-avatar.png", sizes: "any" },
      { url: "/images/vincent-avatar.png", type: "image/png" },
    ],
    apple: "/images/vincent-avatar.png",
  },
  openGraph: {
    title: "Vincent LUFUTU — Ingénieur & Entrepreneur Digital",
    description:
      "Transformer les idées en expériences digitales : full-stack, IA & automatisation. Projets, showreel et collaborations.",
    url: "https://vincentlufutu.netlify.app",
    siteName: "Vincent LUFUTU",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/images/vincent-hero.png",
        width: 1200,
        height: 630,
        alt: "Vincent LUFUTU — Ingénieur & Entrepreneur Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vincent LUFUTU — Ingénieur & Entrepreneur Digital",
    description:
      "Transformer les idées en expériences digitales : full-stack, IA & automatisation.",
    images: ["/images/vincent-hero.png"],
  },
  other: {
    "theme-color": "#b9b9b9",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="antialiased">
      <head>
        <link rel="icon" href="/images/vincent-avatar.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/vincent-avatar.png" />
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
