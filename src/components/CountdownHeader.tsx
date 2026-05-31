"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* ─────────────────────────────────────────────────────────
   ⏳ BIRTHDAY COUNTDOWN HEADER
   A premium visual countdown to June 9th with fluffy
   glassmorphism cards and soft pulsing neon.
   ───────────────────────────────────────────────────────── */

// ⚠️  Target date: June 9th of current/next year
function getTargetDate(): Date {
  const now = new Date();
  const year = now.getMonth() > 5 || (now.getMonth() === 5 && now.getDate() > 9)
    ? now.getFullYear() + 1
    : now.getFullYear();
  return new Date(year, 5, 9, 0, 0, 0); // June = month 5 (0-indexed)
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(): TimeLeft {
  const diff = getTargetDate().getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/* ── Single countdown digit card ── */
function CountdownCard({ value, label }: { value: number; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass neon-border-purple flex flex-col items-center justify-center w-[72px] h-[88px] sm:w-[90px] sm:h-[100px]"
    >
      {/* Animated number — key forces re-mount on change for the pop effect */}
      <motion.span
        key={value}
        initial={{ scale: 1.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="text-2xl sm:text-3xl font-bold gradient-text tabular-nums"
      >
        {String(value).padStart(2, "0")}
      </motion.span>
      <span className="text-[10px] sm:text-xs text-white/40 mt-1 uppercase tracking-widest">
        {label}
      </span>
    </motion.div>
  );
}

export default function CountdownHeader() {
  const [time, setTime] = useState<TimeLeft>(calcTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTime(calcTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const isToday = time.days === 0 && time.hours === 0 && time.minutes === 0 && time.seconds === 0;

  return (
    <section className="py-12 sm:py-16 px-4 text-center">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <p className="text-xs sm:text-sm text-white/40 uppercase tracking-[0.25em] mb-3">
          counting down to something special
        </p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold gradient-text leading-tight">
          {isToday ? "It's Here! 🎉" : "June 9th is Coming"}
        </h2>
        <p className="text-sm text-white/40 mt-3 max-w-xs mx-auto">
          Every second closer to making you smile like crazy.
        </p>
      </motion.div>

      {/* Countdown cards row */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="flex justify-center gap-3 sm:gap-4 mt-10"
      >
        <CountdownCard value={time.days} label="Days" />
        <CountdownCard value={time.hours} label="Hours" />
        <CountdownCard value={time.minutes} label="Mins" />
        <CountdownCard value={time.seconds} label="Secs" />
      </motion.div>

      {/* Subtle glowing divider */}
      <div className="mt-14 mx-auto w-40 h-px bg-gradient-to-r from-transparent via-purple-400/30 to-transparent" />
    </section>
  );
}
