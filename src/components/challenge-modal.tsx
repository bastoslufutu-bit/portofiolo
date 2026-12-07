"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { challengeSteps as STEPS } from "@/lib/data";
import { useLocale } from "@/i18n/locale-context";
import { Avatar } from "@/components/avatar";

/** Mots-clés acceptés pour valider chaque étape (identiques dans les deux langues). */
const SOLUTION_KEYWORDS: Record<number, string> = {
  1: "!isOpen",
  2: "opacity: 1",
  3: "Vincent Lufutu",
  4: "items?",
  5: "slotA.start < slotB.end && slotB.start < slotA.end",
  6: "for (const task of tasks) { await task(); }",
};

export function ChallengeModal({ onClose }: { onClose: () => void }) {
  const { t, tr } = useLocale();
  const [currentStep, setCurrentStep] = useState(0);
  const [userCode, setUserCode] = useState(() => tr(STEPS[0].initialCode));
  const [seconds, setSeconds] = useState(0);
  const [score, setScore] = useState(1200);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [completed, setCompleted] = useState(false);

  const step = STEPS[currentStep];

  useEffect(() => {
    if (completed) return;
    const timer = setInterval(() => {
      setSeconds((s) => s + 1);
      setScore((sc) => Math.max(100, sc - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [completed]);


  const handleTest = () => {
    const cleanUser = userCode.replace(/\s+/g, " ");
    const keyword = SOLUTION_KEYWORDS[step.id].replace(/\s+/g, " ");

    const passed =
      cleanUser.includes(keyword) ||
      (step.id === 1 && (userCode.includes("!isOpen") || userCode.includes("! isOpen") || userCode.includes("true"))) ||
      (step.id === 2 && (userCode.includes("opacity: 1") || userCode.includes("opacity:1"))) ||
      (step.id === 3 && userCode.includes("Vincent Lufutu")) ||
      (step.id === 4 && (userCode.includes("items?") || userCode.includes("items || []") || userCode.includes("items &&"))) ||
      (step.id === 5 && (userCode.includes("slotA.start < slotB.end") || userCode.includes("< slotB.end"))) ||
      (step.id === 6 && (userCode.includes("await") || userCode.includes("for (const") || userCode.includes("for(const")));

    if (passed) {
      setIsSuccess(true);
      setFeedback(t.challenge.success);
      setTimeout(() => {
        if (currentStep < STEPS.length - 1) {
          const next = currentStep + 1;
          setCurrentStep(next);
          setUserCode(tr(STEPS[next].initialCode));
          setFeedback(null);
          setIsSuccess(false);
        } else {
          setCompleted(true);
        }
      }, 1200);
    } else {
      setFeedback(`${t.challenge.failure} ${tr(step.hint)}`);
    }
  };

  const minutes = Math.floor(seconds / 60);
  const remainingSecs = seconds % 60;
  const timeStr = `${String(minutes).padStart(2, "0")}:${String(remainingSecs).padStart(2, "0")}`;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md md:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-code text-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <Avatar className="size-9" ring />
            <div>
              <p className="font-display font-bold text-sm tracking-wide">
                ARE YOU BETTER THAN THE DEVELOPER ?
              </p>
              <p className="font-mono text-xs text-white/50">
                Vincent LUFUTU : <span className="font-bold text-accent">1080 pts</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden font-mono text-xs sm:flex items-center gap-4">
              <span>⏱ {timeStr}</span>
              <span className="rounded-full bg-accent/20 px-2.5 py-1 text-accent font-bold">
                ⭐ {score} pts
              </span>
            </div>
            <button
              onClick={onClose}
              aria-label={t.challenge.close}
              className="grid size-8 place-items-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Content */}
        {!completed ? (
          <div className="grid flex-1 grid-cols-1 overflow-hidden md:grid-cols-[1fr_1.3fr]">
            {/* Left : Instructions */}
            <div className="flex flex-col justify-between border-b border-white/10 p-6 md:border-b-0 md:border-r">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent font-bold">
                    {t.challenge.level} 0{step.id} · {t.challenge.difficulty[step.difficulty]}
                  </span>
                  <span className="font-mono text-xs text-white/40">
                    {currentStep + 1} / {STEPS.length}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">
                  {tr(step.title)}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  {tr(step.instruction)}
                </p>

                <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs font-mono text-white/60">
                  <p className="font-bold text-white/80">{t.challenge.hint}</p>
                  <p className="mt-1">{tr(step.hint)}</p>
                </div>
              </div>

              {feedback && (
                <div
                  className={`mt-4 rounded-xl p-3 text-xs font-mono ${
                    isSuccess
                      ? "bg-green-500/20 text-green-300 border border-green-500/30"
                      : "bg-red-500/20 text-red-300 border border-red-500/30"
                  }`}
                >
                  {feedback}
                </div>
              )}
            </div>

            {/* Right : Code editor */}
            <div className="flex flex-col bg-[#0d0d0e]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs font-mono text-white/40">
                <span>solution.js</span>
                <span>JavaScript / TypeScript</span>
              </div>

              <textarea
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                    e.preventDefault();
                    handleTest();
                  }
                }}
                spellCheck={false}
                className="flex-1 resize-none bg-transparent p-5 font-mono text-sm leading-relaxed text-accent focus:outline-none"
              />

              <div className="flex items-center justify-end gap-3 border-t border-white/10 p-4 sm:justify-between">
                <span className="hidden font-mono text-xs text-white/40 [@media(hover:hover)]:sm:inline">
                  {t.challenge.shortcut}
                </span>
                <button
                  onClick={handleTest}
                  className="w-full whitespace-nowrap rounded-full bg-accent px-6 py-3 sm:w-auto sm:py-2.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110 active:scale-95"
                >
                  {t.challenge.test}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Completion Screen */
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <span className="text-6xl">🏆</span>
            <h3 className="mt-4 font-display text-4xl font-bold">{t.challenge.doneTitle}</h3>
            <p className="mt-2 text-white/70">
              {t.challenge.doneText(timeStr)}
            </p>

            <div className="mt-8 flex gap-8 rounded-2xl border border-white/10 bg-white/5 p-6 font-mono">
              <div>
                <p className="text-xs text-white/50">{t.challenge.yourScore}</p>
                <p className="text-3xl font-bold text-accent">{score} pts</p>
              </div>
              <div className="border-l border-white/10 pl-8">
                <p className="text-xs text-white/50">{t.challenge.devScore}</p>
                <p className="text-3xl font-bold text-white">1080 pts</p>
              </div>
            </div>

            <p className="mt-6 text-sm text-white/80">
              {score >= 1080
                ? t.challenge.win
                : t.challenge.lose}
            </p>

            <button
              onClick={onClose}
              className="btn-dark mt-8 px-8 py-3.5 text-sm font-semibold"
            >
              {t.challenge.close}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
