import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vincent LUFUTU",
  robots: { index: false, follow: true },
  alternates: { languages: { en: "/en", fr: "/fr", "x-default": "/en" } },
};

/** Racine "/" : simple page de redirection vers /en ou /fr. */
export default function RedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#1a1a1a" }}>{children}</body>
    </html>
  );
}
