"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

/* ─────────────────────────────────────────────────────────
   🎬 VILLA CONNECTION CHALLENGE — STEALTH QUIZ
   Step 1: Ask her to write her entrance song
   Step 2: Pick her fav cake from real images
   Step 3: Surprise celebration 🎉
   Beautiful transitions between each step.
   Results go straight to your Google Sheet 📊
   ───────────────────────────────────────────────────────── */

// ── Send preferences to API route → Google Sheets ──
async function sendPreferences(data: { song: string; cake: string; dance: string }) {
  try {
    await fetch("/api/preferences", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  } catch {
    console.warn("Preferences logged locally — check Google Sheet setup.");
  }
}

/* ─── Cake Options — your 7 real images ─── */
const CAKE_OPTIONS = [
  { id: "butterfly",     label: "Butterfly Cake",            img: "/cakes/Butterfly Cake.jpg" },
  { id: "couple",        label: "Couple Red & White Cake",   img: "/cakes/Couple Red and White Cake.jpg" },
  { id: "fire",          label: "Fire Cake",                 img: "/cakes/Fire Cake.jpg" },
  { id: "flower",        label: "Flower Cake",               img: "/cakes/Flower Cake.jpg" },
  { id: "pinata",        label: "Piñata Cake",               img: "/cakes/Pinata Cake.jpg" },
  { id: "star-moon",     label: "Star & Moon Cake",          img: "/cakes/Star and Mood Cake.jpg" },
  { id: "tall",          label: "Tall Cake",                 img: "/cakes/Tall Cake.jpg" },
];

/* ── Sparkle particles for transitions ── */
function TransitionSparkles() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 pointer-events-none overflow-hidden z-20"
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: "50%",
            y: "50%",
            scale: 0,
            opacity: 1,
          }}
          animate={{
            x: `${20 + Math.random() * 60}%`,
            y: `${10 + Math.random() * 80}%`,
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1.2 + Math.random() * 0.6,
            delay: i * 0.06,
            ease: "easeOut",
          }}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: ["#ff6bac", "#c26bff", "#ffb38a", "#ffd6e8", "#e4d4ff", "#fff"][i % 6],
            filter: "blur(0.5px)",
          }}
        />
      ))}
    </motion.div>
  );
}

/* ── Cute transition overlay between steps ── */
function StepTransition({ emoji, text }: { emoji: string; text: string }) {
  return (
    <motion.div
      key="transition"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.5 }}
      className="glass-strong p-10 sm:p-14 text-center relative overflow-hidden"
    >
      <TransitionSparkles />
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.15 }}
        className="text-6xl sm:text-7xl mb-4 relative z-10"
      >
        {emoji}
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-sm sm:text-base text-white/60 font-medium relative z-10"
      >
        {text}
      </motion.p>
    </motion.div>
  );
}

/* ─── Main Component ─── */
interface BirthdayQuizProps {
  onComplete?: () => void;
}

export default function BirthdayQuiz({ onComplete }: BirthdayQuizProps) {
  // Steps: 1=song, 1.5=transition, 2=cake, 2.5=transition, 3=dance, 3.5=danceGif, 4=heartfelt, 5=surprise
  const [step, setStep] = useState<number>(1);
  const [songName, setSongName] = useState("");
  const [selectedCake, setSelectedCake] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [danceNoPos, setDanceNoPos] = useState({ x: 0, y: 0 });
  const [danceNoMoved, setDanceNoMoved] = useState(false);
  const [danceNoCount, setDanceNoCount] = useState(0);

  /* Auto-advance from transition steps */
  useEffect(() => {
    if (step === 1.5) {
      const t = setTimeout(() => setStep(2), 1800);
      return () => clearTimeout(t);
    }
    if (step === 2.5) {
      const t = setTimeout(() => setStep(3), 1800);
      return () => clearTimeout(t);
    }
    if (step === 3.5) {
      // Send all quiz data when dance is confirmed
      sendPreferences({ song: songName.trim(), cake: selectedCake, dance: "Yes" });
      const t = setTimeout(() => {
        setStep(4);
      }, 4000);
      return () => clearTimeout(t);
    }
  }, [step, onComplete]);

  /* Lock in song → cute transition → cake */
  const handleSongSubmit = () => {
    if (!songName.trim()) return;
    setStep(1.5); // transition screen
  };

  /* Lock in cake → cute transition → surprise */
  const handleCakeSelect = (cakeId: string) => {
    setSelectedCake(cakeId);
    setConfirming(true);
  };

  const handleConfirmCake = () => {
    setStep(2.5); // transition screen
  };

  /* Dance quiz helpers */
  const dodgeDanceNo = () => {
    const maxX = typeof window !== 'undefined' && window.innerWidth < 640 ? 70 : 140;
    const maxY = typeof window !== 'undefined' && window.innerWidth < 640 ? 50 : 100;
    setDanceNoPos({
      x: (Math.random() - 0.5) * maxX * 2,
      y: (Math.random() - 0.5) * maxY * 2,
    });
    setDanceNoMoved(true);
    setDanceNoCount((p) => p + 1);
  };

  const handleDanceYes = () => {
    setStep(3.5);
  };

  const danceNoTaunt = danceNoCount === 0 ? "" : danceNoCount === 1 ? "Wrong answer 😒" : danceNoCount === 2 ? "Phir se? 😤" : danceNoCount >= 3 ? "Bas yes bol de yaar 🫠" : "";

  /* Step progress (1 → 2 → 3 → 4 → 5, ignoring transitions) */
  const visualStep = step <= 1.5 ? 1 : step <= 2.5 ? 2 : step <= 3.5 ? 3 : step <= 4 ? 4 : 5;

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
          🌹 villa connection challenge
        </p>
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold gradient-text">
          The Ultimate Vibe Check
        </h2>
        <p className="text-sm text-white/35 mt-3 max-w-sm mx-auto">
          Main character entry honi chahiye na — toh pehle vibe set karte hai.
        </p>
      </motion.div>

      {/* Step indicator — 5 dots */}
      <div className="flex justify-center gap-2 mb-8">
        {[1, 2, 3, 4, 5].map((s) => (
          <motion.div
            key={s}
            animate={{
              width: s === visualStep ? 40 : 24,
              opacity: s <= visualStep ? 1 : 0.3,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`h-1.5 rounded-full ${
              s <= visualStep
                ? "bg-gradient-to-r from-pink-400 to-purple-400"
                : "bg-white/10"
            }`}
          />
        ))}
      </div>

      <div className="max-w-2xl mx-auto relative">
        <AnimatePresence mode="wait">

          {/* ──────── STEP 1: SONG NAME ──────── */}
          {step === 1 && (
            <motion.div
              key="song"
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(8px)", scale: 0.95 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="space-y-4"
            >
              <div className="glass-strong p-6 sm:p-8 text-center">
                <motion.div
                  animate={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="text-4xl sm:text-5xl mb-4"
                >
                  🎵
                </motion.div>

                <p className="text-sm text-white/50 mb-1 italic">Entrance Vibe Check 🎬</p>
                <h3 className="font-display text-lg sm:text-xl text-white/90 leading-relaxed mb-2">
                  Splitsvilla/Bday ka Grand Entry Session hai — tu andar walk kar rahi hai with full main character energy.
                </h3>
                <p className="text-sm text-white/50 mb-6">
                  Stereo pe konsa gaana bajega? Naam likh de 👇
                </p>

                {/* Song name input */}
                <div className="space-y-3">
                  <input
                    type="text"
                    value={songName}
                    onChange={(e) => setSongName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSongSubmit()}
                    placeholder="Gaane ka naam likh yahan..."
                    className="
                      w-full px-5 py-4 rounded-2xl text-center text-base
                      bg-white/5 backdrop-blur-xl border border-white/10 outline-none
                      placeholder:text-white/25 text-white/85
                      transition-all duration-300
                      focus:ring-2 focus:ring-purple-400/30 focus:border-purple-400/40
                    "
                    autoComplete="off"
                  />

                  <AnimatePresence>
                    {songName.trim() && (
                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={handleSongSubmit}
                        className="
                          w-full py-3.5 rounded-2xl text-sm font-medium
                          bg-gradient-to-r from-pink-500/80 to-purple-500/80
                          text-white shadow-lg shadow-purple-500/20
                          hover:shadow-purple-500/30 transition-all duration-300
                        "
                      >
                        Yeh gaana final hai 🎤
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>

                <p className="text-[10px] text-white/20 mt-4">
                  Koi bhi gaana — Hindi, English, Punjabi, Telugu — woh sun ke samjh jayenge 😏
                </p>
              </div>
            </motion.div>
          )}

          {/* ──────── TRANSITION 1→2 ──────── */}
          {step === 1.5 && (
            <StepTransition
              emoji="💅"
              text="Song locked in! Ab cake ki baari..."
            />
          )}

          {/* ──────── STEP 2: CAKE (Image Grid) ──────── */}
          {step === 2 && (
            <motion.div
              key="cake"
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(8px)", scale: 0.95 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="space-y-4"
            >
              <div className="glass-strong p-6 sm:p-8 text-center">
                <motion.div
                  animate={{ rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="text-4xl sm:text-5xl mb-4"
                >
                  🎂
                </motion.div>

                <p className="text-sm text-white/50 mb-1 italic">Aesthetic Cake Round 🎂</p>
                <h3 className="font-display text-lg sm:text-xl text-white/90 leading-relaxed mb-2">
                  Villa celebration ho aur cake na ho? Not possible.
                </h3>
                <p className="text-xs text-white/35 mb-6">
                  Jo vibe match kare woh tap kar — take your time 👇
                </p>
                <p className="text-[10px] text-white/25 mb-4 italic">
                  PS: Piñata cake is not that good tbh, just saying 🤷‍♂️
                </p>

                {/* Cake image grid — 2 cols mobile, 3 cols desktop */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {CAKE_OPTIONS.map((cake, i) => (
                    <motion.button
                      key={cake.id}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCakeSelect(cake.id)}
                      className={`
                        relative rounded-2xl overflow-hidden aspect-square
                        transition-all duration-300 border-2
                        ${selectedCake === cake.id
                          ? "border-pink-400 ring-2 ring-pink-400/30 scale-[1.02]"
                          : "border-white/10 hover:border-white/20"
                        }
                      `}
                    >
                      <Image
                        src={cake.img}
                        alt={cake.label}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 45vw, 200px"
                      />

                      {/* Dark overlay for label readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                      {/* Cake name */}
                      <div className="absolute bottom-0 left-0 right-0 p-2.5">
                        <p className="text-[11px] sm:text-xs font-semibold text-white drop-shadow-md">
                          {cake.label}
                        </p>
                      </div>

                      {/* Selected checkmark */}
                      <AnimatePresence>
                        {selectedCake === cake.id && (
                          <motion.div
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15 }}
                            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-pink-500 flex items-center justify-center shadow-lg"
                          >
                            <span className="text-white text-sm">✓</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  ))}
                </div>

                {/* Confirm button — appears after selection */}
                <AnimatePresence>
                  {confirming && selectedCake && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ type: "spring", stiffness: 200, damping: 20 }}
                      className="mt-5"
                    >
                      <p className="text-xs text-white/30 mb-2">
                        Selected: <span className="text-pink-300 font-medium">{CAKE_OPTIONS.find(c => c.id === selectedCake)?.label}</span>
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={handleConfirmCake}
                        className="
                          w-full py-3.5 rounded-2xl text-sm font-medium
                          bg-gradient-to-r from-pink-500/80 to-purple-500/80
                          text-white shadow-lg shadow-purple-500/20
                          hover:shadow-purple-500/30 transition-all duration-300
                        "
                      >
                        Yeh wala final hai ✨
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* ──────── TRANSITION 2→3 ──────── */}
          {step === 2.5 && (
            <StepTransition
              emoji="💃"
              text="Ab asli sawaal aata hai..."
            />
          )}

          {/* ──────── STEP 3: WILL YOU DANCE WITH ME? ──────── */}
          {step === 3 && (
            <motion.div
              key="dance"
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(8px)", scale: 0.95 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="space-y-4"
            >
              <div className="glass-strong p-6 sm:p-10 text-center relative overflow-hidden">
                {/* Dancing couple animation */}
                <div className="flex justify-center items-end gap-2 mb-6">
                  <motion.div
                    animate={{
                      rotate: [-8, 8, -8],
                      y: [0, -6, 0],
                    }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                    className="text-5xl sm:text-6xl"
                  >
                    🕺
                  </motion.div>
                  <motion.div
                    animate={{
                      rotate: [8, -8, 8],
                      y: [0, -8, 0],
                    }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
                    className="text-5xl sm:text-6xl"
                  >
                    💃
                  </motion.div>
                </div>

                {/* Musical notes floating */}
                {["♪", "♫", "♩", "♬"].map((note, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [-10, -40, -10],
                      x: [0, (i % 2 === 0 ? 15 : -15), 0],
                      opacity: [0.2, 0.6, 0.2],
                      rotate: [0, i % 2 === 0 ? 20 : -20, 0],
                    }}
                    transition={{
                      duration: 2.5 + i * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.4,
                    }}
                    className="absolute text-xl sm:text-2xl text-purple-300/40 pointer-events-none"
                    style={{ left: `${20 + i * 20}%`, top: "30%" }}
                  >
                    {note}
                  </motion.div>
                ))}

                {/* Sparkle floor */}
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        opacity: [0.1, 0.6, 0.1],
                        scale: [0.8, 1.2, 0.8],
                      }}
                      transition={{
                        duration: 1 + i * 0.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.15,
                      }}
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        background: ["#ff6bac", "#c26bff", "#ffb38a", "#ffd6e8", "#e4d4ff", "#fff", "#c26bff"][i],
                      }}
                    />
                  ))}
                </div>

                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-display text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent mb-2"
                >
                  Will you dance with me?
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-sm text-white/40 mb-8 italic"
                >
                  On your birthday. Our song. Just us. 🌙✨
                </motion.p>

                {/* Angry taunt for no attempts */}
                <AnimatePresence mode="wait">
                  {danceNoCount > 0 && (
                    <motion.p
                      key={danceNoCount}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className="text-red-400 text-sm sm:text-base font-semibold mb-4"
                    >
                      {danceNoTaunt}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Yes / No buttons */}
                <div className="flex items-center justify-center gap-6 relative min-h-[70px]">
                  <motion.button
                    onClick={handleDanceYes}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    animate={danceNoCount > 2 ? { scale: [1, 1.06, 1] } : {}}
                    transition={danceNoCount > 2 ? { duration: 0.8, repeat: Infinity } : {}}
                    className="
                      px-8 sm:px-10 py-3.5 rounded-2xl font-bold text-base sm:text-lg tracking-wide
                      bg-gradient-to-r from-pink-500 to-purple-500
                      text-white shadow-lg shadow-purple-500/30
                      hover:shadow-purple-500/50 transition-shadow duration-300
                      relative z-10
                    "
                  >
                    Yes! 💃✨
                  </motion.button>

                  <motion.button
                    onMouseEnter={dodgeDanceNo}
                    onTouchStart={dodgeDanceNo}
                    onClick={dodgeDanceNo}
                    animate={{ x: danceNoPos.x, y: danceNoPos.y }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    className="
                      px-8 py-3.5 rounded-2xl font-bold text-base tracking-wide
                      bg-white/5 border border-white/10 text-white/50
                      cursor-not-allowed relative z-10
                    "
                  >
                    No 🙄
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ──────── TRANSITION 3→4: Dance GIF celebration ──────── */}
          {step === 3.5 && (
            <motion.div
              key="dance-gif"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="glass-strong p-6 sm:p-10 text-center relative overflow-hidden"
            >
              {/* Sparkles */}
              <TransitionSparkles />

              {/* Dance GIF */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="relative z-10 mx-auto mb-5"
              >
                <motion.div
                  animate={{ boxShadow: ["0 0 30px rgba(194,107,255,0.2)", "0 0 60px rgba(255,107,172,0.3)", "0 0 30px rgba(194,107,255,0.2)"] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded-2xl overflow-hidden border border-white/10 inline-block"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/Gifs/dance.gif"
                    alt="Dance celebration"
                    className="w-52 h-52 sm:w-64 sm:h-64 object-cover block"
                  />
                </motion.div>
              </motion.div>

              {/* Caption */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="relative z-10 font-display text-xl sm:text-2xl font-bold bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent mb-2"
              >
                It&apos;s a yes! 💖
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="relative z-10 text-xs text-white/35 italic"
              >
                this is gonna be so much fun ✨
              </motion.p>
            </motion.div>
          )}

          {/* ──────── STEP 4: HEARTFELT MESSAGE ──────── */}
          {step === 4 && (
            <motion.div
              key="heartfelt"
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(8px)", scale: 0.95 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="glass-strong p-8 sm:p-10 text-center relative overflow-hidden"
            >
              {/* Soft ambient glow */}
              <motion.div
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse at center, rgba(194,107,255,0.08), transparent 70%)",
                }}
              />

              <motion.div className="relative z-10 space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }}
                  className="text-5xl sm:text-6xl"
                >
                  🤍
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="font-display text-xl sm:text-2xl gradient-text font-bold"
                >
                  One last thing...
                </motion.h3>

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  className="glass rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-pink-500/5 to-purple-500/5 border border-white/5 max-w-sm mx-auto space-y-4"
                >
                  <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                    I honestly don&apos;t know how you&apos;ll react to all this —
                    <span className="text-white/85 font-medium"> whether you&apos;ll love it or not.</span>
                  </p>
                  <p className="text-sm text-white/50 leading-relaxed">
                    Because that&apos;s all I want. I just want to make sure your birthday is as special as you are. Nothing more, nothing less. 💜
                  </p>
                </motion.div>

                {/* Continue button */}
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                  onClick={() => {
                    setStep(5);
                    onComplete?.();
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-semibold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-shadow"
                >
                  Yes, I am 🥹
                </motion.button>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.5 }}
                  className="text-[10px] text-white/20"
                >
                  (there&apos;s no other option btw 😌)
                </motion.p>
              </motion.div>
            </motion.div>
          )}

          {/* ──────── STEP 5: SURPRISE CELEBRATION ──────── */}
          {step === 5 && (
            <motion.div
              key="surprise"
              initial={{ opacity: 0, scale: 0.85, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="glass-strong p-8 sm:p-12 text-center relative overflow-hidden"
            >
              {/* Background sparkles */}
              <TransitionSparkles />

              {/* Floating hearts */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {["💜", "✨", "🎉", "💖", "🌸", "⭐"].map((e, i) => (
                  <motion.div
                    key={i}
                    initial={{ y: "110%", x: `${15 + i * 14}%`, opacity: 0 }}
                    animate={{
                      y: [null, "-20%"],
                      opacity: [0, 1, 0.8, 0],
                      rotate: [0, i % 2 === 0 ? 20 : -20],
                    }}
                    transition={{
                      duration: 3 + i * 0.5,
                      delay: 0.3 + i * 0.2,
                      ease: "easeOut",
                    }}
                    className="absolute text-xl sm:text-2xl"
                  >
                    {e}
                  </motion.div>
                ))}
              </div>

              {/* Main celebration content */}
              <motion.div className="relative z-10">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 180, damping: 12, delay: 0.2 }}
                  className="text-6xl sm:text-7xl mb-5"
                >
                  🎉
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="font-display text-2xl sm:text-3xl gradient-text font-bold mb-3"
                >
                  Challenge Complete!
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-sm text-white/50 mb-6 leading-relaxed max-w-sm mx-auto"
                >
                  Tera main character energy successfully capture ho gaya 🌹
                  <br />
                  <span className="text-white/30 text-xs">
                    (kisi ko pata bhi nahi chalega yeh data kahan gaya 😏)
                  </span>
                </motion.p>

                {/* Recap of choices */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="space-y-5 max-w-xs mx-auto"
                >
                  {/* Selected cake image */}
                  {selectedCake && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1, type: "spring", stiffness: 200, damping: 15 }}
                      className="relative mx-auto"
                    >
                      {/* Ambient glow */}
                      <motion.div
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -inset-4 rounded-3xl pointer-events-none"
                        style={{
                          background: "radial-gradient(circle, rgba(255,107,172,0.15), transparent 70%)",
                          filter: "blur(15px)",
                        }}
                      />
                      <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-lg shadow-pink-500/10">
                        <Image
                          src={CAKE_OPTIONS.find(c => c.id === selectedCake)?.img || ""}
                          alt={CAKE_OPTIONS.find(c => c.id === selectedCake)?.label || "Cake"}
                          width={200}
                          height={200}
                          className="w-44 h-44 sm:w-52 sm:h-52 object-cover mx-auto block"
                        />
                        {/* Bottom fade */}
                        <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-black/60 to-transparent" />
                        <motion.p
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.3 }}
                          className="absolute bottom-2 inset-x-0 text-center text-xs text-white/80 font-medium"
                        >
                          Your pick 🎂✨
                        </motion.p>
                      </div>
                    </motion.div>
                  )}

                  {/* Choice recap card */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4 }}
                    className="glass rounded-2xl p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex items-center gap-3 text-left">
                      <span className="text-xl">🎵</span>
                      <div>
                        <p className="text-[10px] text-white/30 uppercase tracking-wider">Your anthem</p>
                        <p className="text-sm text-white/75 font-medium">{songName}</p>
                      </div>
                    </div>
                    <div className="w-full h-px bg-white/5" />
                    <div className="flex items-center gap-3 text-left">
                      <span className="text-xl">🎂</span>
                      <div>
                        <p className="text-[10px] text-white/30 uppercase tracking-wider">Your cake vibe</p>
                        <p className="text-sm text-white/75 font-medium">
                          {CAKE_OPTIONS.find(c => c.id === selectedCake)?.label}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3 }}
                  className="text-[10px] text-white/15 mt-6"
                >
                  scroll karte raho... abhi aur hai 👀
                </motion.p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
