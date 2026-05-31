"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─────────────────────────────────────────────────────────
   🎵 MUSIC PLAYER — Ambient Background Music
   Auto-plays on first user interaction (browser policy).
   Floating mute/unmute pill in bottom-right corner.
   ───────────────────────────────────────────────────────── */

const MUSIC_SRC = "/TreatYouBetter.mp3";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [muted, setMuted] = useState(false);
  const [started, setStarted] = useState(false);
  const [showPulse, setShowPulse] = useState(true);

  /* ── Create audio element on mount ── */
  useEffect(() => {
    const audio = new Audio(MUSIC_SRC);
    audio.loop = true;
    audio.volume = 0.35; // gentle background level
    audio.preload = "auto";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  /* ── Start playback on first user tap anywhere ── */
  const startAudio = useCallback(() => {
    if (started || !audioRef.current) return;
    audioRef.current.play().then(() => {
      setStarted(true);
      // Stop the attention pulse after 3s
      setTimeout(() => setShowPulse(false), 3000);
    }).catch(() => {
      // Browser blocked autoplay — will retry on next interaction
    });
  }, [started]);

  useEffect(() => {
    // Listen for any user interaction to start audio (browser autoplay policy)
    const events = ["click", "touchstart", "keydown"] as const;
    events.forEach((e) => document.addEventListener(e, startAudio, { once: false, passive: true }));
    return () => {
      events.forEach((e) => document.removeEventListener(e, startAudio));
    };
  }, [startAudio]);

  /* ── Toggle mute ── */
  const toggleMute = () => {
    if (!audioRef.current) return;
    if (!started) {
      // First interaction — start playing
      audioRef.current.play().then(() => setStarted(true)).catch(() => {});
      return;
    }
    const next = !muted;
    setMuted(next);
    audioRef.current.muted = next;
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      onClick={toggleMute}
      className="
        fixed bottom-6 right-6 z-50
        w-12 h-12 sm:w-14 sm:h-14 rounded-full
        glass neon-border-purple
        flex items-center justify-center
        cursor-pointer
        active:scale-90 transition-transform duration-200
      "
      aria-label={muted ? "Unmute music" : "Mute music"}
    >
      {/* Attention pulse ring — draws her eye to it initially */}
      <AnimatePresence>
        {showPulse && !started && (
          <motion.div
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 rounded-full border border-purple-400/40"
          />
        )}
      </AnimatePresence>

      {/* Animated bars / muted icon */}
      {muted || !started ? (
        <motion.div
          key="muted"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          className="text-lg sm:text-xl text-white/50"
        >
          🔇
        </motion.div>
      ) : (
        <motion.div
          key="playing"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          className="flex items-end gap-[3px] h-5"
        >
          {/* Animated equalizer bars */}
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              animate={{
                height: ["40%", "100%", "60%", "90%", "40%"],
              }}
              transition={{
                duration: 0.8 + i * 0.15,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.1,
              }}
              className="w-[3px] rounded-full bg-gradient-to-t from-pink-400 to-purple-400"
            />
          ))}
        </motion.div>
      )}
    </motion.button>
  );
}
