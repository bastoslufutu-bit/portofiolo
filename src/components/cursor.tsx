"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUpRightIcon } from "@/components/icons";
import { useLocale } from "@/i18n/locale-context";

export function CursorBadge() {
  const { t } = useLocale();
  const fallback = t.cursor.view;
  const [label, setLabel] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 420, damping: 38, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 420, damping: 38, mass: 0.6 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const zone = target?.closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(zone ? zone.dataset.cursor || fallback : null);
    };
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", over, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
    };
  }, [x, y, fallback]);

  return (
    <AnimatePresence>
      {label && (
        <motion.div
          className="pointer-events-none fixed left-0 top-0 z-[85] hidden size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-sm font-bold text-ink shadow-2xl md:grid"
          style={{ x: springX, y: springY }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <span className="flex items-center gap-1 uppercase tracking-wide">
            {label} <ArrowUpRightIcon className="size-4" />
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
