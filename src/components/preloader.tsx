"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/i18n/locale-context";
import { Avatar } from "@/components/avatar";

export function Preloader() {
  const { t } = useLocale();
  const [isLoading, setIsLoading] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-white"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Avatar className="size-20" ring alt="Vincent LUFUTU" />
          </motion.div>

          <div className="mt-6 h-8 overflow-hidden font-display text-2xl font-semibold tracking-tight">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {t.preloader.hello}
            </motion.p>
          </div>

          <p className="mt-2 text-sm text-white/40">{t.preloader.tagline}</p>

          <p className="absolute bottom-8 right-8 font-display text-[18vw] font-bold leading-none tracking-tighter text-white/[0.06] md:text-[12vw]">
            {count}
          </p>

          <motion.div
            className="absolute bottom-0 left-0 h-[3px] bg-accent"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.2, ease: "linear" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
