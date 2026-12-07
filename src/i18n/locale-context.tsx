"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { L, Locale } from "./config";
import { ui, type UiStrings } from "./ui";

type LocaleValue = {
  locale: Locale;
  /** Textes de l'interface dans la langue courante */
  t: UiStrings;
  /** Choisit la bonne langue d'un texte traduit { en, fr } */
  tr: <T>(value: L<T>) => T;
};

const LocaleContext = createContext<LocaleValue | null>(null);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value: LocaleValue = { locale, t: ui[locale], tr: (v) => v[locale] };
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside <LocaleProvider>");
  return ctx;
}
