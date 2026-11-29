import { SparkIcon, ArrowUpRightIcon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="mx-auto mt-6 flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-2 pb-4 text-sm font-medium text-ink/70">
      <p>
        © 2026 Vincent LUFUTU · Entrepreneur Digital
      </p>
      <p className="flex items-center gap-2">
        Construit avec <SparkIcon className="size-3.5 text-accent" /> &amp; beaucoup d&apos;IA
      </p>
      <a href="#top" className="inline-flex items-center gap-1.5 hover:text-ink">
        Retour en haut{" "}
        <ArrowUpRightIcon className="size-3.5 -rotate-45" />
      </a>
    </footer>
  );
}
