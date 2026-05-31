"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─────────────────────────────────────────────────────────
   🔐 GATEKEEPER ENTRANCE
   Phase 1: "What's the magic number?" question
   Phase 2: Start.gif reveal
   Phase 3: "Are you excited what's next?" text
   Phase 4: Yes / No buttons (No dodges & angry emojis)
   Phase 5: Unlock transition
   ───────────────────────────────────────────────────────── */

const ANGRY_EMOJIS = ["😡", "🤬", "💢", "👿", "😤", "🔥", "💀", "😠"];

// Accept variations like "9", "9th", "june 9", "june 9th"
function checkAnswer(input: string): boolean {
  const cleaned = input.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  return ["9", "09", "9th", "june9", "june9th", "nine", "junenine"].includes(cleaned);
}

interface GatekeeperProps {
  onUnlock: () => void;
}

export default function Gatekeeper({ onUnlock }: GatekeeperProps) {
  // Phases: "question" → "reveal" (gif + text + buttons all together) → "unlocked"
  const [phase, setPhase] = useState<"question" | "reveal" | "unlocked">("question");
  const [showText, setShowText] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [angryEmojis, setAngryEmojis] = useState<{ id: number; emoji: string; x: number; y: number }[]>([]);
  const [noAttempts, setNoAttempts] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const emojiIdRef = useRef(0);

  /* ── Handle question submit ── */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkAnswer(input)) {
      setError(false);
      setPhase("reveal");
    } else {
      setError(true);
      setTimeout(() => setError(false), 600);
    }
  };

  /* ── Stagger text & buttons appearance after gif shows ── */
  useEffect(() => {
    if (phase === "reveal") {
      const textTimer = setTimeout(() => setShowText(true), 2500);
      const btnTimer = setTimeout(() => setShowButtons(true), 5500);
      return () => { clearTimeout(textTimer); clearTimeout(btnTimer); };
    }
  }, [phase]);

  /* ── "Yes" clicked ── */
  const handleYes = () => {
    setPhase("unlocked");
    setTimeout(onUnlock, 1200);
  };

  /* ── "No" hover / touch — teleport button & spawn angry emoji ── */
  const dodgeNo = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault();
      e.stopPropagation();

      // Spawn angry emoji at current cursor position
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
        const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
        const emoji = ANGRY_EMOJIS[emojiIdRef.current % ANGRY_EMOJIS.length];
        emojiIdRef.current += 1;
        setAngryEmojis((prev) => [
          ...prev,
          { id: emojiIdRef.current, emoji, x: clientX - rect.left, y: clientY - rect.top },
        ]);
        // Remove after animation
        setTimeout(() => {
          setAngryEmojis((prev) => prev.filter((em) => em.id !== emojiIdRef.current));
        }, 1200);
      }

      // Teleport "No" button to random spot
      const maxX = typeof window !== 'undefined' && window.innerWidth < 640 ? 80 : 160;
      const maxY = typeof window !== 'undefined' && window.innerWidth < 640 ? 60 : 120;
      setNoPos({
        x: (Math.random() - 0.5) * maxX * 2,
        y: (Math.random() - 0.5) * maxY * 2,
      });
      setNoAttempts((p) => p + 1);
    },
    []
  );

  /* ── Messages that escalate with each "No" attempt ── */
  const noMessage = noAttempts === 0
    ? ""
    : noAttempts === 1
    ? "Really? 😒"
    : noAttempts === 2
    ? "Try again… 😤"
    : noAttempts === 3
    ? "You can't say no! 😡"
    : noAttempts === 4
    ? "STOP IT 🤬"
    : "JUST CLICK YES!!! 💀🔥";

  /* ── Word-by-word text animation ── */
  const words = "Are you excited what's next?".split(" ");

  return (
    <AnimatePresence mode="wait">
      {phase !== "unlocked" ? (
        <motion.div
          key="gate"
          ref={containerRef}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center px-6 overflow-hidden"
          style={{ background: "linear-gradient(160deg, #0d0b1a 0%, #1a0e2e 50%, #0d0b1a 100%)" }}
        >
          {/* Decorative floating orbs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full opacity-20"
              style={{ background: "radial-gradient(circle, #ff6bac, transparent 70%)", filter: "blur(80px)" }}
            />
            <motion.div
              animate={{ y: [0, 25, 0], x: [0, -20, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full opacity-20"
              style={{ background: "radial-gradient(circle, #c26bff, transparent 70%)", filter: "blur(80px)" }}
            />
          </div>

          {/* ─── Phase 0: Question — "What's the magic number?" ─── */}
          <AnimatePresence mode="wait">
            {phase === "question" && (
              <motion.form
                key="question-phase"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.08, filter: "blur(10px)" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 w-full max-w-md text-center space-y-8"
              >
                {/* Lock icon */}
                <motion.div
                  animate={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="text-5xl mb-2"
                >
                  🔒
                </motion.div>

                {/* Heading */}
                <div>
                  <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white/90 leading-snug">
                    One tiny question...
                  </h1>
                  <p className="text-sm text-white/50 mt-3 leading-relaxed">
                    What&apos;s the magic number this June? 🤔
                  </p>
                </div>

                {/* Input field with shake animation on error */}
                <motion.div
                  animate={error ? { x: [-12, 12, -8, 8, -4, 4, 0] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type it here..."
                    className={`
                      w-full px-5 py-4 rounded-2xl text-center text-base
                      bg-white/5 backdrop-blur-xl border outline-none
                      placeholder:text-white/30 text-white/90
                      transition-all duration-300 focus:ring-2
                      ${error
                        ? "border-red-400/60 focus:ring-red-400/30"
                        : "border-white/10 focus:ring-purple-400/30 focus:border-purple-400/40"
                      }
                    `}
                    autoFocus
                    autoComplete="off"
                  />
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-300/80 text-xs mt-3"
                    >
                      Hmm, that&apos;s not it. Think harder 💭
                    </motion.p>
                  )}
                </motion.div>

                {/* Submit button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="
                    w-full py-4 rounded-2xl font-medium text-sm tracking-wide
                    bg-gradient-to-r from-pink-500/80 to-purple-500/80
                    text-white shadow-lg shadow-purple-500/20
                    hover:shadow-purple-500/30 transition-shadow duration-300
                    active:shadow-purple-500/10
                  "
                >
                  Unlock ✨
                </motion.button>

                <p className="text-[11px] text-white/25 mt-4">
                  Hint: a date in June that belongs to a Cute Diva 🥰💅
                </p>
                <p className="text-[10px] text-white/20 mt-1.5 italic">
                  ⚠️ Warning: She doesn&apos;t take &quot;cute&quot; as a compliment 🙇‍♂️
                </p>
              </motion.form>
            )}

            {/* ─── Phase 1: Reveal — gif + text + buttons all together ─── */}
            {phase === "reveal" && (
              <motion.div
                key="reveal-phase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 1.08, filter: "blur(12px)" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="relative z-10 flex flex-col items-center w-full max-w-md space-y-6"
              >
                {/* ── GIF — always visible, polished frame ── */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.85, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* Ambient glow behind the frame */}
                  <motion.div
                    animate={{
                      opacity: [0.4, 0.7, 0.4],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -inset-4 sm:-inset-6 rounded-[2rem] pointer-events-none"
                    style={{
                      background: "radial-gradient(ellipse at center, rgba(194,107,255,0.15), rgba(255,107,172,0.08) 50%, transparent 70%)",
                      filter: "blur(20px)",
                    }}
                  />

                  {/* Outer ring — thin gradient border */}
                  <div
                    className="relative rounded-[1.75rem] p-[1.5px]"
                    style={{
                      background: "linear-gradient(135deg, rgba(194,107,255,0.5), rgba(255,107,172,0.3) 50%, rgba(194,107,255,0.5))",
                    }}
                  >
                    {/* Inner container — dark matte bg flush with image */}
                    <div
                      className="rounded-[calc(1.75rem-1.5px)] overflow-hidden"
                      style={{ background: "linear-gradient(160deg, #130f24, #1a0e2e)" }}
                    >
                      {/* Thin inner shadow overlay for depth */}
                      <div className="relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/Gifs/Start.gif"
                          alt="Welcome"
                          className="w-56 h-56 sm:w-72 sm:h-72 object-cover block"
                        />
                        {/* Vignette — soft dark edges blending gif into bg */}
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            boxShadow: "inset 0 0 40px 8px rgba(13,11,26,0.5)",
                          }}
                        />
                        {/* Bottom fade for seamless transition to text */}
                        <div
                          className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
                          style={{
                            background: "linear-gradient(to top, rgba(13,11,26,0.7), transparent)",
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Subtle reflection / shine sweep */}
                  <motion.div
                    animate={{ x: ["-120%", "120%"] }}
                    transition={{ duration: 3, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-[1.75rem] overflow-hidden pointer-events-none"
                  >
                    <div
                      className="w-1/3 h-full"
                      style={{
                        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)",
                        transform: "skewX(-15deg)",
                      }}
                    />
                  </motion.div>
                </motion.div>

                {/* ── Text — fades in word-by-word after delay ── */}
                <AnimatePresence>
                  {showText && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      className="text-center"
                    >
                      <div className="flex flex-wrap justify-center gap-x-3 gap-y-2 px-4">
                        {words.map((word, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, y: 25, filter: "blur(8px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{
                              duration: 0.5,
                              delay: 0.2 + i * 0.22,
                              ease: "easeOut",
                            }}
                            className="font-display text-2xl sm:text-4xl font-bold bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent"
                          >
                            {word}
                          </motion.span>
                        ))}
                      </div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.8, duration: 0.5 }}
                        className="mt-3 text-2xl sm:text-3xl"
                      >
                        ✨🎉✨
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ── Buttons — appear after text ── */}
                <AnimatePresence>
                  {showButtons && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="w-full space-y-5"
                    >
                      {/* Escalating angry message */}
                      <AnimatePresence mode="wait">
                        {noAttempts > 0 && (
                          <motion.p
                            key={noAttempts}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ type: "spring", stiffness: 400, damping: 15 }}
                            className="text-red-400 text-lg sm:text-xl font-bold text-center"
                          >
                            {noMessage}
                          </motion.p>
                        )}
                      </AnimatePresence>

                      {/* Button row */}
                      <div className="flex items-center justify-center gap-8 relative min-h-[80px]">
                        {/* YES button */}
                        <motion.button
                          onClick={handleYes}
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.95 }}
                          animate={noAttempts > 2 ? { scale: [1, 1.05, 1] } : {}}
                          transition={noAttempts > 2 ? { duration: 0.8, repeat: Infinity } : {}}
                          className="
                            px-10 py-4 rounded-2xl font-bold text-lg sm:text-xl tracking-wide
                            bg-gradient-to-r from-green-400 to-emerald-500
                            text-white shadow-lg shadow-green-500/30
                            hover:shadow-green-500/50 transition-shadow duration-300
                            relative z-10
                          "
                        >
                          Yes! 🥳
                        </motion.button>

                        {/* NO button — dodges on hover/touch */}
                        <motion.button
                          onMouseEnter={dodgeNo}
                          onTouchStart={dodgeNo}
                          onClick={dodgeNo}
                          animate={{ x: noPos.x, y: noPos.y }}
                          transition={{ type: "spring", stiffness: 500, damping: 20 }}
                          whileTap={{ scale: 0.9 }}
                          className="
                            px-10 py-4 rounded-2xl font-bold text-lg sm:text-xl tracking-wide
                            bg-gradient-to-r from-red-500/70 to-red-600/70
                            text-white/80 shadow-lg shadow-red-500/20
                            hover:shadow-red-500/40 transition-shadow duration-300
                            cursor-not-allowed relative z-10
                          "
                        >
                          No 😐
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Floating angry emojis — spawn at cursor on "No" attempts ── */}
          <AnimatePresence>
            {angryEmojis.map((em) => (
              <motion.div
                key={em.id}
                initial={{ opacity: 1, scale: 0.3, x: em.x, y: em.y }}
                animate={{
                  opacity: 0,
                  scale: 2.5,
                  y: em.y - 120,
                  rotate: (Math.random() - 0.5) * 60,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute text-4xl sm:text-5xl pointer-events-none z-40"
                style={{ left: 0, top: 0 }}
              >
                {em.emoji}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        /* ─── Unlock Transition: soft radial wipe ─── */
        <motion.div
          key="unlock"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "linear-gradient(160deg, #0d0b1a 0%, #1a0e2e 50%, #0d0b1a 100%)" }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-6xl"
          >
            💜
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
