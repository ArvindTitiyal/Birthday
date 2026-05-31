"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─────────────────────────────────────────────────────────
   🎈 BALLOON POP — Burst to reveal heartfelt GIF moments
   ───────────────────────────────────────────────────────── */

interface BalloonData {
  id: number;
  gif: string;
  message: string;
  caption: string;
  delay: number;
}

const BALLOONS: BalloonData[] = [
  {
    id: 1,
    gif: "/Gifs/littleGirl.gif",
    message: "This is you — a little ball of chaos wrapped in the most adorable packaging. Never lose this side of you. 🤍",
    caption: "The Girl Who Never Grew Up",
    delay: 0,
  },
  {
    id: 2,
    gif: "/Gifs/fight.gif",
    message: "I'm the calm one. You're the storm. But honestly? Your mood swings are my favourite plot twists — bas kabhi reason bhi bta diya karo mood off hone ka vese krunga toh nahi 🥰",
    caption: "Our Beautiful Mess",
    delay: 0.15,
  },
  {
    id: 3,
    gif: "/Gifs/Console.gif",
    message: "When the world gets heavy, I just want you to know — you never have to carry it alone. I'm right here. Always. 🫂",
    caption: "I'll Always Be Here",
    delay: 0.3,
  },
];

/* ── Single Balloon ── */
function Balloon({
  balloon,
  onPop,
}: {
  balloon: BalloonData;
  onPop: (id: number) => void;
}) {
  const [stage, setStage] = useState<"idle" | "bursting" | "revealed">("idle");

  const handlePop = () => {
    if (stage !== "idle") return;
    setStage("bursting");
    onPop(balloon.id);
    setTimeout(() => setStage("revealed"), 700);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.6,
        delay: balloon.delay,
        type: "spring",
        stiffness: 200,
        damping: 18,
      }}
      onClick={handlePop}
      className="relative cursor-pointer flex flex-col items-center"
    >
      <div className="relative min-h-[160px] sm:min-h-[180px] flex items-center justify-center">

        {/* ── Stage 1: Floating balloon ── */}
        {stage === "idle" && (
          <motion.div
            animate={{
              y: [0, -8, 0, -5, 0],
              rotate: [-2, 2, -1, 1, -2],
            }}
            transition={{
              duration: 3 + balloon.delay * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.85 }}
            className="relative"
          >
            <motion.div
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -inset-3 rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(194,107,255,0.15), transparent 70%)",
                filter: "blur(10px)",
              }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Gifs/balloon.gif"
              alt="Balloon"
              className="w-24 h-28 sm:w-28 sm:h-32 object-contain drop-shadow-lg"
            />
            <motion.p
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-[10px] text-white/30 text-center mt-1"
            >
              tap to pop 🎈
            </motion.p>
          </motion.div>
        )}

        {/* ── Stage 2: Burst explosion ── */}
        {stage === "bursting" && (
          <motion.div
            className="relative flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32"
          >
            <motion.div
              initial={{ scale: 0.2, opacity: 1 }}
              animate={{ scale: 3, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute w-20 h-20 rounded-full border-2 border-pink-400/50"
            />
            <motion.div
              initial={{ scale: 0.5, opacity: 0.9 }}
              animate={{ scale: 2.5, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute w-16 h-16 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(255,107,172,0.7), rgba(194,107,255,0.5) 50%, transparent 70%)",
              }}
            />
            <motion.span
              initial={{ scale: 0.5, opacity: 1 }}
              animate={{ scale: [0.5, 1.8, 0], opacity: [1, 1, 0], rotate: [0, 20, -10] }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-4xl sm:text-5xl relative z-10"
            >
              💥
            </motion.span>
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              const dist = 50 + Math.random() * 20;
              return (
                <motion.div
                  key={i}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist,
                    scale: 0,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.02 }}
                  className="absolute w-2.5 h-2.5 rounded-full"
                  style={{
                    background: ["#ff6bac", "#c26bff", "#ffb38a", "#ffd6e8", "#e4d4ff", "#ff4466", "#ffcc00", "#aa66ff"][i],
                  }}
                />
              );
            })}
          </motion.div>
        )}

        {/* ── Stage 3: Revealed GIF + Message ── */}
        {stage === "revealed" && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
            className="flex flex-col items-center gap-3 w-full"
          >
            {/* GIF with premium frame */}
            <div className="relative group">
              {/* Ambient glow */}
              <motion.div
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-3 rounded-2xl pointer-events-none"
                style={{
                  background: "radial-gradient(circle, rgba(194,107,255,0.2), transparent 70%)",
                  filter: "blur(12px)",
                }}
              />
              {/* GIF container */}
              <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-lg shadow-purple-500/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={balloon.gif}
                  alt={balloon.caption}
                  className="w-32 h-28 sm:w-40 sm:h-36 object-cover"
                />
                {/* Vignette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.3) 100%)",
                  }}
                />
                {/* Bottom fade for caption */}
                <div className="absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-black/70 to-transparent" />
                {/* Caption on GIF */}
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-1.5 inset-x-0 text-center text-[10px] sm:text-xs text-white/80 font-medium px-2"
                >
                  {balloon.caption}
                </motion.p>
              </div>
            </div>

            {/* Heartfelt message */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-[11px] sm:text-xs text-white/50 leading-relaxed text-center max-w-[180px] sm:max-w-[200px]"
            >
              {balloon.message}
            </motion.p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

interface BalloonPopProps {
  onComplete?: () => void;
}

export default function BalloonPop({ onComplete }: BalloonPopProps) {
  const [poppedIds, setPoppedIds] = useState<Set<number>>(new Set());
  const [completed, setCompleted] = useState(false);

  const handlePop = (id: number) => {
    setPoppedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  // Trigger completion after all balloons popped
  useEffect(() => {
    if (poppedIds.size >= BALLOONS.length && !completed) {
      setCompleted(true);
      onComplete?.();
    }
  }, [poppedIds, completed, onComplete]);

  const progress = poppedIds.size;
  const total = BALLOONS.length;

  return (
    <section className="py-14 sm:py-20 px-4">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 sm:mb-14"
      >
        <p className="text-xs text-white/40 uppercase tracking-[0.25em] mb-3">
          each balloon holds a little piece of my heart
        </p>
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold gradient-text">
          Ready for a Birthday Adventure? 🎈
        </h2>
      </motion.div>

      {/* Balloon grid — single column on very small, 3 cols on mobile+ */}
      <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
        {BALLOONS.map((b) => (
          <Balloon key={b.id} balloon={b} onPop={handlePop} />
        ))}
      </div>

      {/* Progress tracker */}
      {!completed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 text-center"
        >
          <p className="text-xs text-white/25">
            {progress}/{total} popped — burst them all 💜
          </p>
          <div className="mt-2 mx-auto w-32 h-1 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              animate={{ width: `${(progress / total) * 100}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              className="h-full rounded-full bg-gradient-to-r from-pink-400 to-purple-400"
            />
          </div>
        </motion.div>
      )}

      {/* Completed — emotional message */}
      <AnimatePresence>
        {completed && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 150, damping: 15, delay: 0.2 }}
            className="mt-12 sm:mt-16 text-center space-y-6 max-w-sm mx-auto"
          >
            {/* Glowing divider */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="h-px mx-auto bg-gradient-to-r from-transparent via-pink-400/40 to-transparent"
            />

            {/* Emotional message */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="glass p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-pink-500/5 to-purple-500/5 border border-white/5 space-y-3"
            >
              <p className="text-sm sm:text-base text-white/55 leading-relaxed">
                Behind all the teasing —
                <span className="text-white/80 font-medium"> I just want to make your birthday feel as special as you are to me 🥰.</span>
              </p>
              <p className="text-sm text-white/45 leading-relaxed">
                So get ready. Something unforgettable is coming. And no, you don&apos;t get to say no. 😤💜
              </p>
            </motion.div>

            {/* Call to scroll */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="space-y-2 pt-2"
            >
              <p className="text-xs text-white/25">
                let&apos;s begin the adventure 👇
              </p>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="text-white/20 text-lg"
              >
                ↓
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
