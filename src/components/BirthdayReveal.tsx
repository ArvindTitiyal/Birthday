"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

/* ─────────────────────────────────────────────────────────
   🎉 CLIMAX SECTION — Surprise Reveal
   Builds anticipation → "Yes" fires confetti →
   Reveals the birthday surprise plan + dress gif.
   ───────────────────────────────────────────────────────── */

/* ── Confetti cannon helper ── */
function fireConfetti() {
  const duration = 4000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 65,
      origin: { x: 0, y: 0.7 },
      colors: ["#ff6bac", "#c26bff", "#ffb38a", "#ffd6e8", "#e4d4ff"],
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 65,
      origin: { x: 1, y: 0.7 },
      colors: ["#ff6bac", "#c26bff", "#ffb38a", "#ffd6e8", "#e4d4ff"],
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };

  confetti({
    particleCount: 120,
    spread: 100,
    origin: { x: 0.5, y: 0.5 },
    colors: ["#ff6bac", "#c26bff", "#ffb38a", "#ffd6e8", "#e4d4ff", "#ffffff"],
    startVelocity: 45,
    gravity: 0.8,
  });

  frame();
}

export default function BirthdayReveal() {
  const [accepted, setAccepted] = useState(false);
  const [showDress, setShowDress] = useState(false);
  const [showFinale, setShowFinale] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noMoved, setNoMoved] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const dodgeNo = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    const maxX = Math.min(rect.width - 120, isMobile ? 150 : rect.width - 120);
    const maxY = Math.min(rect.height - 50, isMobile ? 80 : rect.height - 50);
    setNoPos({
      x: Math.random() * maxX,
      y: Math.random() * maxY,
    });
    setNoMoved(true);
    setNoCount((p) => p + 1);
  }, []);

  const handleYes = () => {
    setAccepted(true);
    fireConfetti();
    // Show dress gif after a short dramatic pause
    setTimeout(() => setShowDress(true), 2000);
    // Show finale birthday wish after dress reveal
    setTimeout(() => setShowFinale(true), 6000);
  };

  useEffect(() => {
    const handler = () => { if (noMoved) dodgeNo(); };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, [noMoved, dodgeNo]);

  const noTaunt = noCount === 0 ? "" : noCount === 1 ? "Nice try 😏" : noCount === 2 ? "It's not gonna work 😤" : noCount >= 3 ? "Just say yes already! 🫠" : "";

  return (
    <section className="py-14 sm:py-24 px-4">
      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="max-w-lg mx-auto text-center"
          >
            {/* Floating gift */}
            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [0, -3, 3, 0],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="text-5xl sm:text-7xl mb-6"
            >
              🎁
            </motion.div>

            {/* Heading */}
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold gradient-text leading-snug mb-3">
              Wait... there&apos;s more.
            </h2>
            <p className="text-sm sm:text-base text-white/40 mb-2 leading-relaxed">
              You thought this was it? Oh no no no.
              <br />
              Your birthday has a whole chapter you haven&apos;t seen yet.
            </p>
            <p className="text-xs text-white/25 mb-10 italic">
              Ready to find out? 👇
            </p>

            {/* Angry taunt message */}
            <AnimatePresence mode="wait">
              {noCount > 0 && (
                <motion.p
                  key={noCount}
                  initial={{ opacity: 0, scale: 0.5, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="text-pink-400 text-sm sm:text-base font-semibold mb-4"
                >
                  {noTaunt}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Button zone */}
            <div
              ref={containerRef}
              className="relative h-48 sm:h-56 w-full max-w-sm mx-auto"
            >
              {/* YES — always centered */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  animate={noCount > 2 ? { scale: [1, 1.05, 1] } : {}}
                  transition={noCount > 2 ? { duration: 0.8, repeat: Infinity } : {}}
                  onClick={handleYes}
                  className="
                    px-10 py-4 rounded-2xl font-bold text-base sm:text-lg
                    bg-gradient-to-r from-pink-500 to-purple-500
                    text-white shadow-xl shadow-purple-500/30
                    hover:shadow-purple-500/50 transition-shadow
                    min-w-[160px]
                  "
                >
                  Yes! Let&apos;s Go 💜
                </motion.button>
              </div>

              {/* NO — runs away */}
              <motion.button
                animate={noMoved ? { x: noPos.x, y: noPos.y } : {}}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                onHoverStart={dodgeNo}
                onTouchStart={dodgeNo}
                onMouseEnter={dodgeNo}
                className={`
                  px-8 py-3 rounded-2xl font-medium text-sm
                  bg-white/5 border border-white/10 text-white/50
                  hover:bg-white/10 transition-colors cursor-not-allowed
                  min-w-[110px] z-20
                  ${noMoved ? "absolute top-0 left-0" : "absolute left-1/2 -translate-x-1/2 bottom-4"}
                `}
              >
                Nah 😑
              </motion.button>
            </div>
          </motion.div>
        ) : (
          /* ──────── REVEAL ──────── */
          <motion.div
            key="reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-md mx-auto space-y-8"
          >
            {/* Invitation card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
            >
              <div className="glass-strong neon-border-pink p-8 sm:p-10 text-center bg-gradient-to-br from-pink-500/10 via-purple-500/5 to-transparent">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
                  className="text-6xl sm:text-7xl mb-4"
                >
                  🎀
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="font-display text-2xl sm:text-3xl font-bold gradient-text mb-3"
                >
                  It&apos;s Your Day, Almost.
                </motion.h3>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="space-y-4"
                >
                  <div className="w-16 h-px mx-auto bg-gradient-to-r from-transparent via-pink-400/40 to-transparent" />

                  <p className="text-white/60 text-sm leading-relaxed">
                    No hints. No spoilers. No negotiations.
                    <br />
                    <span className="text-white/80 font-medium">Just show up and let me handle the rest. 😌</span>
                  </p>

                  <div className="glass p-5 rounded-2xl bg-white/[0.03] mt-6">
                    <p className="text-xs text-white/30 uppercase tracking-widest mb-2">mark your calendar</p>
                    <p className="font-display text-3xl sm:text-4xl font-bold gradient-text">
                      June 9th
                    </p>
                    <p className="text-xs text-white/40 mt-2">
                      You&apos;re not ready for what&apos;s coming. But your outfit is. 😏✨
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* ── Dress GIF reveal ── */}
            <AnimatePresence>
              {showDress && (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* Ambient glow */}
                  <motion.div
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -inset-4 sm:-inset-6 rounded-3xl pointer-events-none"
                    style={{
                      background: "radial-gradient(ellipse at center, rgba(255,107,172,0.12), rgba(194,107,255,0.06) 50%, transparent 70%)",
                      filter: "blur(20px)",
                    }}
                  />

                  <div className="glass-strong neon-border-purple p-6 sm:p-8 text-center bg-gradient-to-br from-purple-500/10 via-pink-500/5 to-transparent">
                    {/* Subtitle above gif */}
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-xs text-white/40 uppercase tracking-[0.25em] mb-4"
                    >
                    </motion.p>

                    {/* GIF frame */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
                      className="relative mx-auto"
                    >
                      <div
                        className="rounded-2xl p-[1.5px] mx-auto inline-block"
                        style={{
                          background: "linear-gradient(135deg, rgba(255,107,172,0.4), rgba(194,107,255,0.3) 50%, rgba(255,107,172,0.4))",
                        }}
                      >
                        <div className="rounded-[calc(1rem-1.5px)] overflow-hidden bg-[#0d0b1a]">
                          <div className="relative">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src="/Gifs/afterlookingatherInBdayDress.gif"
                              alt="My reaction to the dress"
                              className="w-56 h-56 sm:w-72 sm:h-72 object-cover block mx-auto"
                            />
                            {/* Vignette */}
                            <div
                              className="absolute inset-0 pointer-events-none"
                              style={{ boxShadow: "inset 0 0 40px 8px rgba(13,11,26,0.4)" }}
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Caption below gif */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                      className="mt-5 space-y-2"
                    >
                      <p className="font-display text-lg sm:text-xl font-bold bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                        Me after seeing you in that dress
                      </p>
                      <p className="text-xs text-white/35 italic">
                        can&apos;t wait. genuinely can&apos;t wait. 🫠
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Finale: Happy Birthday + Dance GIFs ── */}
            <AnimatePresence>
              {showFinale && (
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="relative mt-12 sm:mt-16"
                >
                  {/* Big Birthday Wish */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 150, damping: 12 }}
                    className="text-center mb-10 sm:mb-14"
                  >
                    {/* Balloon gif */}
                    <motion.div
                      initial={{ opacity: 0, y: -30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className="mx-auto mb-6"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/Gifs/balloons2.gif"
                        alt="Balloons"
                        className="w-28 h-28 sm:w-36 sm:h-36 object-contain mx-auto drop-shadow-lg"
                      />
                    </motion.div>

                    {/* Greeting line */}
                    <motion.p
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.7 }}
                      className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-white/70 tracking-wide mb-2"
                    >
                      Happiest Birthday in Advance
                    </motion.p>

                    {/* Name — hero text */}
                    <motion.h2
                      initial={{ opacity: 0, scale: 0.85, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ delay: 1, duration: 0.8, type: "spring", stiffness: 120, damping: 12 }}
                      className="font-display text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent leading-tight"
                    >
                      Nandini Malkin
                    </motion.h2>

                    {/* Emojis */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.3, type: "spring", stiffness: 200 }}
                      className="mt-3 mb-6"
                    >
                      <span className="text-3xl sm:text-4xl">🙇‍♂️</span>
                      <span className="text-3xl sm:text-4xl ml-2">🎂</span>
                    </motion.div>

                    {/* Decorative divider */}
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "6rem" }}
                      transition={{ delay: 1.4, duration: 0.8, ease: "easeOut" }}
                      className="h-px mx-auto bg-gradient-to-r from-transparent via-pink-400/40 to-transparent mb-6"
                    />

                    {/* Birthday cake gif */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.5, type: "spring", stiffness: 180, damping: 14 }}
                      className="mx-auto mb-6"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/Gifs/bdaycake.gif"
                        alt="Birthday Cake"
                        className="w-32 h-32 sm:w-40 sm:h-40 object-contain mx-auto drop-shadow-lg"
                      />
                    </motion.div>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.8 }}
                      className="text-sm sm:text-base text-white/50 font-light italic leading-relaxed max-w-xs mx-auto"
                    >
                      See you soon. It&apos;s going to be unforgettable. 💜✨
                    </motion.p>
                  </motion.div>

                  {/* Dance GIF Grid — celebration vibes */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2, duration: 0.8 }}
                    className="space-y-4"
                  >
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2.2 }}
                      className="text-center text-xs text-white/30 uppercase tracking-[0.2em] mb-4"
                    >
                      celebration mode: ON 🕺💃
                    </motion.p>

                    {/* Dance GIFs in a scrolling row */}
                    <div className="relative overflow-hidden rounded-2xl">
                      {/* Ambient glow behind */}
                      <motion.div
                        animate={{ opacity: [0.2, 0.5, 0.2] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background: "radial-gradient(ellipse at center, rgba(194,107,255,0.1), transparent 70%)",
                          filter: "blur(20px)",
                        }}
                      />

                      <div className="grid grid-cols-3 gap-2 sm:gap-3 p-2">
                        {[
                          { src: "/Gifs/dance1.gif", alt: "Dance 1" },
                          { src: "/Gifs/dance2.gif", alt: "Dance 2" },
                          { src: "/Gifs/dance3.gif", alt: "Dance 3" },
                          { src: "/Gifs/dance4.gif", alt: "Dance 4" },
                          { src: "/Gifs/dance5.gif", alt: "Dance 5" },
                          { src: "/Gifs/dance6.gif", alt: "Dance 6" },
                        ].map((gif, i) => (
                          <motion.div
                            key={gif.src}
                            initial={{ opacity: 0, scale: 0.7, rotate: -5 + i * 2 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{
                              delay: 2.4 + i * 0.2,
                              type: "spring",
                              stiffness: 200,
                              damping: 15,
                            }}
                            className="relative rounded-xl overflow-hidden border border-white/10 shadow-lg shadow-purple-500/10"
                          >
                            <motion.div
                              animate={{ scale: [1, 1.02, 1] }}
                              transition={{ duration: 2 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={gif.src}
                                alt={gif.alt}
                                className="w-full h-24 sm:h-32 object-cover"
                              />
                            </motion.div>
                            {/* Subtle vignette */}
                            <div
                              className="absolute inset-0 pointer-events-none"
                              style={{ boxShadow: "inset 0 0 20px 4px rgba(0,0,0,0.3)" }}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Final sign-off */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 4, duration: 1 }}
                    className="text-center mt-10 sm:mt-14 space-y-3"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="text-4xl"
                    >
                      💜
                    </motion.div>
                    <p className="text-sm text-white/40 italic">
                      Can&apos;t wait to celebrate with you.
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
              className="text-center text-[11px] text-white/20 pt-4"
            >
              crafted with overthinking, caffeine & a lot of heart 💜
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
