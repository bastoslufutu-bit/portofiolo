import type { Metadata } from "next";
import "./globals.css";
import "./components.css";

export const metadata: Metadata = {
  title: "Vincent LUFUTU — Ingénieur & Entrepreneur Digital",
  description:
    "Portfolio de Vincent LUFUTU, ingénieur en computer engineering : entrepreneur digital, builder full-stack et créateur technologique IA. Projets, services, expertise et prise de rendez-vous.",
  openGraph: {
    title: "Vincent LUFUTU — Ingénieur & Entrepreneur Digital",
    description:
      "Transformer les idées en expériences digitales : full-stack, IA & automatisation. Es-tu meilleur que le développeur ? Relève le défi.",
    locale: "fr_FR",
    type: "website",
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
