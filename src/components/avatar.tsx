import Image from "next/image";
import { profile } from "@/lib/data";

/**
 * Photo de Vincent en pastille ronde, recadrée sur le visage.
 * Remplace l'ancienne icône étoile comme signature visuelle du site.
 */
export function Avatar({
  className = "size-9",
  ring = false,
  alt = "",
}: {
  className?: string;
  /** Liseré orange autour de la photo */
  ring?: boolean;
  alt?: string;
}) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-full bg-ink ${
        ring ? "ring-2 ring-accent ring-offset-2 ring-offset-transparent" : ""
      } ${className}`}
    >
      <Image
        src={profile.avatarImage}
        alt={alt}
        fill
        sizes="96px"
        className="scale-[2.3] object-cover [transform-origin:37%_25%]"
      />
    </span>
  );
}
