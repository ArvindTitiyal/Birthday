"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* ─── Component Imports ─── */
import Gatekeeper from "@/components/Gatekeeper";
import CountdownHeader from "@/components/CountdownHeader";
import BalloonPop from "@/components/BalloonPop";
import BirthdayQuiz from "@/components/BirthdayQuiz";
import PhotoGallery from "@/components/PhotoGallery";
import BirthdayReveal from "@/components/BirthdayReveal";
import MusicPlayer from "@/components/MusicPlayer";

/* ─────────────────────────────────────────────────────────
   🏠 MAIN PAGE — Orchestrator
   Controls the gatekeeper lock and reveals the full
   surprise experience once authenticated.
   ───────────────────────────────────────────────────────── */

export default function Home() {
  const [unlocked, setUnlocked] = useState(false);
  const [wordsRead, setWordsRead] = useState(false);
  const [challengeComplete, setChallengeComplete] = useState(false);

  return (
    <>
      {/* ── Gatekeeper overlay — blocks everything until unlocked ── */}
      <AnimatePresence>
        {!unlocked && <Gatekeeper onUnlock={() => setUnlocked(true)} />}
      </AnimatePresence>

      {/* ── Main surprise content ── */}
      <AnimatePresence>
        {unlocked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="min-h-screen pb-20"
          >
            {/* 🎵 Background music player — floating mute/unmute button */}
            <MusicPlayer />

            {/* 1 — Countdown to June 9th */}
            <CountdownHeader />

            {/* Soft section divider */}
            <div className="mx-auto w-32 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* 2 — Unsaid Words bento grid */}
            <BalloonPop onComplete={() => setWordsRead(true)} />

            {/* Teaser after Unsaid Words — shows until all cards tapped */}
            {!wordsRead && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="relative py-20 sm:py-28 overflow-hidden"
              >
                {/* Soft clouds */}
                {[
                  { w: "w-56 sm:w-72", h: "h-16 sm:h-20", x: ["-8%", "6%", "-8%"], top: "top-2", left: "left-[5%]", color: "#e4d4ff", dur: 14 },
                  { w: "w-48 sm:w-64", h: "h-12 sm:h-16", x: ["5%", "-8%", "5%"], top: "top-10", left: "right-[10%]", color: "#ffd6e8", dur: 17 },
                  { w: "w-44 sm:w-56", h: "h-10 sm:h-14", x: ["-4%", "8%", "-4%"], top: "bottom-4", left: "left-[25%]", color: "#ffb38a", dur: 12 },
                ].map((c, i) => (
                  <motion.div
                    key={`wc-${i}`}
                    animate={{ x: c.x }}
                    transition={{ duration: c.dur, repeat: Infinity, ease: "easeInOut", delay: i * 2 }}
                    className={`absolute ${c.w} ${c.h} rounded-full ${c.top} ${c.left}`}
                    style={{ background: `radial-gradient(ellipse, ${c.color}, transparent 65%)`, filter: "blur(28px)", opacity: 0.1 }}
                  />
                ))}

                {/* Flowers */}
                {["🌸", "🌺", "🌷", "💮", "🌼"].map((f, i) => (
                  <motion.div
                    key={`wf-${i}`}
                    animate={{ y: [0, -10, 5, -8, 0], rotate: [0, 12, -8, 6, 0] }}
                    transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
                    className="absolute text-xl sm:text-2xl opacity-35"
                    style={{ left: `${10 + i * 18}%`, top: `${20 + (i % 2) * 40}%` }}
                  >
                    {f}
                  </motion.div>
                ))}

                {/* Text */}
                <div className="text-center relative z-10">
                  <motion.div animate={{ opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 3, repeat: Infinity }}>
                    <p className="text-sm sm:text-base text-white/35 font-display">tap every card above to continue</p>
                    <p className="text-xl mt-2">💌</p>
                  </motion.div>
                  <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="mt-3 text-white/20 text-xl">↑</motion.div>
                </div>
              </motion.div>
            )}

            {/* 3 — Villa Challenge (only after all words read) */}
            <AnimatePresence>
              {wordsRead && (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                >
                  <div className="mx-auto w-32 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  <BirthdayQuiz onComplete={() => setChallengeComplete(true)} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Teaser — dreamy clouds, flowers & butterflies hinting more below */}
            {!challengeComplete && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="relative py-28 sm:py-40 overflow-hidden"
              >
                {/* ── Large drifting clouds ── */}
                {[
                  { w: "w-72 sm:w-96", h: "h-20 sm:h-28", x: ["-10%", "8%", "-10%"], top: "top-0", left: "left-[-5%]", color: "#e4d4ff", dur: 14, delay: 0 },
                  { w: "w-56 sm:w-80", h: "h-16 sm:h-24", x: ["5%", "-12%", "5%"], top: "top-8 sm:top-12", left: "right-[-8%]", color: "#ffd6e8", dur: 18, delay: 2 },
                  { w: "w-64 sm:w-72", h: "h-14 sm:h-20", x: ["-5%", "10%", "-5%"], top: "bottom-4 sm:bottom-8", left: "left-[15%]", color: "#d4ffe4", dur: 16, delay: 4 },
                  { w: "w-48 sm:w-64", h: "h-12 sm:h-16", x: ["8%", "-6%", "8%"], top: "top-1/3", left: "right-[5%]", color: "#ffb38a", dur: 20, delay: 6 },
                ].map((cloud, i) => (
                  <motion.div
                    key={`cloud-${i}`}
                    animate={{ x: cloud.x }}
                    transition={{ duration: cloud.dur, repeat: Infinity, ease: "easeInOut", delay: cloud.delay }}
                    className={`absolute ${cloud.w} ${cloud.h} rounded-full ${cloud.top} ${cloud.left}`}
                    style={{
                      background: `radial-gradient(ellipse, ${cloud.color}, transparent 65%)`,
                      filter: "blur(30px)",
                      opacity: 0.12,
                    }}
                  />
                ))}

                {/* ── Floating butterflies — bigger, more visible ── */}
                {[
                  { left: "8%",  top: "15%", size: "text-3xl sm:text-4xl", dur: 6,   delay: 0,   path: { y: [0, -25, 8, -18, 0], x: [0, 20, -10, 25, 0] } },
                  { left: "75%", top: "20%", size: "text-2xl sm:text-3xl", dur: 7.5, delay: 1.5, path: { y: [0, -20, 12, -15, 0], x: [0, -18, 8, -22, 0] } },
                  { left: "45%", top: "60%", size: "text-3xl sm:text-4xl", dur: 8,   delay: 3,   path: { y: [0, -30, 5, -22, 0], x: [0, 15, -12, 18, 0] } },
                  { left: "20%", top: "70%", size: "text-2xl sm:text-3xl", dur: 6.5, delay: 2,   path: { y: [0, -18, 10, -12, 0], x: [0, -14, 6, -10, 0] } },
                  { left: "85%", top: "55%", size: "text-xl sm:text-2xl",  dur: 9,   delay: 4,   path: { y: [0, -22, 6, -16, 0], x: [0, 12, -8, 14, 0] } },
                ].map((b, i) => (
                  <motion.div
                    key={`butterfly-${i}`}
                    animate={{
                      ...b.path,
                      rotate: [0, 12, -12, 8, 0],
                    }}
                    transition={{
                      duration: b.dur,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: b.delay,
                    }}
                    className={`absolute ${b.size} opacity-50 drop-shadow-lg`}
                    style={{ left: b.left, top: b.top }}
                  >
                    🦋
                  </motion.div>
                ))}

                {/* ── Scattered flowers — drifting gently ── */}
                {[
                  { emoji: "🌸", left: "12%", top: "25%", size: "text-2xl sm:text-3xl", dur: 7,  delay: 0.5 },
                  { emoji: "🌺", left: "70%", top: "35%", size: "text-xl sm:text-2xl",  dur: 9,  delay: 2 },
                  { emoji: "🌷", left: "35%", top: "10%", size: "text-2xl sm:text-3xl", dur: 8,  delay: 1 },
                  { emoji: "💮", left: "88%", top: "15%", size: "text-xl sm:text-2xl",  dur: 10, delay: 3 },
                  { emoji: "🌼", left: "55%", top: "75%", size: "text-2xl sm:text-3xl", dur: 7.5, delay: 1.5 },
                  { emoji: "🌸", left: "5%",  top: "65%", size: "text-xl sm:text-2xl",  dur: 11, delay: 4 },
                  { emoji: "🌺", left: "92%", top: "70%", size: "text-lg sm:text-xl",   dur: 8.5, delay: 2.5 },
                ].map((f, i) => (
                  <motion.div
                    key={`flower-${i}`}
                    animate={{
                      y: [0, -10, 6, -8, 0],
                      x: [0, 8 * (i % 2 === 0 ? 1 : -1), -6, 10 * (i % 2 === 0 ? -1 : 1), 0],
                      rotate: [0, 15, -10, 8, 0],
                      scale: [1, 1.08, 0.95, 1.05, 1],
                    }}
                    transition={{
                      duration: f.dur,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: f.delay,
                    }}
                    className={`absolute ${f.size} opacity-40 drop-shadow-md`}
                    style={{ left: f.left, top: f.top }}
                  >
                    {f.emoji}
                  </motion.div>
                ))}

                {/* ── Floating sparkle particles ── */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={`sparkle-${i}`}
                    animate={{
                      y: [0, -20, 5, -15, 0],
                      opacity: [0.1, 0.4, 0.15, 0.35, 0.1],
                      scale: [0.8, 1.2, 0.9, 1.1, 0.8],
                    }}
                    transition={{
                      duration: 4 + i * 0.7,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.6,
                    }}
                    className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full"
                    style={{
                      left: `${8 + i * 11}%`,
                      top: `${20 + (i % 3) * 25}%`,
                      background: ["#ff6bac", "#c26bff", "#ffb38a", "#ffd6e8", "#e4d4ff", "#d4ffe4", "#fff", "#c26bff"][i],
                      boxShadow: `0 0 8px ${["#ff6bac", "#c26bff", "#ffb38a", "#ffd6e8", "#e4d4ff", "#d4ffe4", "#fff", "#c26bff"][i]}`,
                    }}
                  />
                ))}

                {/* ── Teaser text — centered, bigger ── */}
                <div className="text-center relative z-10">
                  <motion.div
                    animate={{ opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    className="space-y-2"
                  >
                    <p className="text-base sm:text-lg text-white/40 font-display font-medium tracking-wide">
                      complete the challenge to unlock more
                    </p>
                    <p className="text-2xl sm:text-3xl">✨🦋✨</p>
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="mt-5 text-white/25 text-2xl sm:text-3xl"
                  >
                    ↓
                  </motion.div>
                </div>
              </motion.div>
            )}

            {/* 4 & 5 — Only revealed after challenge is complete */}
            <AnimatePresence>
              {challengeComplete && (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                >
                  <div className="mx-auto w-32 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                  {/* 4 — Memory Lane scroll timeline */}
                  <PhotoGallery />

                  <div className="mx-auto w-32 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                  {/* 5 — "Are You Ready?" climax */}
                  <BirthdayReveal />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer whisper */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-center text-[10px] text-white/15 mt-16 pb-8"
            >
              crafted with overthinking, caffeine & a lot of heart 💜
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
