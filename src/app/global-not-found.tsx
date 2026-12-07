import Link from "next/link";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — Vincent LUFUTU",
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="grid min-h-screen place-items-center bg-ink px-6 text-center text-white">
        <div>
          <p className="font-mono text-sm text-accent">404</p>
          <h1 className="mt-3 text-4xl font-bold">Page not found · Page introuvable</h1>
          <p className="mt-6 flex justify-center gap-4 text-lg">
            <Link className="underline underline-offset-4 hover:text-accent" href="/en">
              Back home
            </Link>
            <Link className="underline underline-offset-4 hover:text-accent" href="/fr">
              Retour à l&apos;accueil
            </Link>
          </p>
        </div>
      </body>
    </html>
  );
}
