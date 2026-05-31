"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

/* ─────────────────────────────────────────────────────────
   🖼️ FRAMES OF US — Anime Photo Memories
   A gorgeous, scroll-driven gallery of anime-styled
   moments. Each frame tells a micro-story with a
   photo, a caption pulled from the heart, and a
   reveal interaction.
   ───────────────────────────────────────────────────────── */

interface MemoryFrame {
  id: number;
  src: string;
  caption: string;
  subtitle: string;
  story: string;
  tilt: number; // slight rotation for "pinned on a board" feel
  accent: string; // gradient accent color
}

const FRAMES: MemoryFrame[] = [
  {
    id: 1,
    src: "/Anime/when i was to shy to click pic with her.PNG",
    caption: "When I Was Too Shy",
    subtitle: "to click a pic with her",
    story:
      "Standing right there, phone in hand, heart going 180 bpm — and I still couldn't ask. So I just... stood there. Like a statue. A very awkward, overthinking statue. 🗿",
    tilt: -2,
    accent: "from-purple-400/20 to-pink-400/10",
  },
  {
    id: 2,
    src: "/Anime/cafe.PNG",
    caption: "The Café",
    subtitle: "where time stopped for us",
    story:
      "That one corner table. Two overpriced coffees. And conversations that made hours feel like minutes. This place? It's ours now. Permanently booked in my head. ☕✨",
    tilt: 1.5,
    accent: "from-amber-400/15 to-orange-400/10",
  },
  {
    id: 3,
    src: "/Anime/dessert.PNG",
    caption: "The Dessert",
    subtitle: "because you deserve sweet things",
    story:
      "You looked at that dessert the way I look at you — with zero self-control and full commitment. I knew right then — this girl gets it. 🍰",
    tilt: -1,
    accent: "from-pink-400/20 to-rose-400/10",
  },
  {
    id: 4,
    src: "/Anime/she loves clicking picture of her and i love clicking picture of her.PNG",
    caption: "She Loves Clicking Pics of Her",
    subtitle: "and I love clicking pics of her",
    story:
      "It's my phone, but she owns the gallery. She loves taking pics, I love clicking hers. Selfies, random poses, blurry experiments — all her. We're both obsessed, just from different angles. 📸💜",
    tilt: 2,
    accent: "from-violet-400/20 to-blue-400/10",
  },
];

/* ── Single memory frame card ── */
function FrameCard({ frame, index }: { frame: MemoryFrame; index: number }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: frame.tilt * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: frame.tilt }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => setFlipped((p) => !p)}
      className="cursor-pointer group"
    >
      <div className="relative">
        {/* Ambient glow behind the frame */}
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute -inset-3 sm:-inset-4 rounded-2xl bg-gradient-to-br ${frame.accent} pointer-events-none`}
          style={{ filter: "blur(20px)" }}
        />

        {/* Photo frame */}
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
          }}
        >
          {/* Gradient border */}
          <div
            className="p-[1.5px] rounded-2xl"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.03) 50%, rgba(194,107,255,0.2))",
            }}
          >
            <div className="rounded-[calc(1rem-1.5px)] overflow-hidden bg-[#0d0b1a]">
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={frame.src}
                  alt={frame.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Vignette overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    boxShadow: "inset 0 0 60px 10px rgba(13,11,26,0.4)",
                  }}
                />

                {/* Bottom gradient for text readability */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1/3 pointer-events-none"
                  style={{
                    background: "linear-gradient(to top, rgba(13,11,26,0.95), rgba(13,11,26,0.4) 60%, transparent)",
                  }}
                />

                {/* Caption overlay on photo */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <motion.p
                    className="font-display text-lg sm:text-xl font-bold text-white/90 leading-tight"
                    style={{ textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}
                  >
                    {frame.caption}
                  </motion.p>
                  <p
                    className="text-xs sm:text-sm text-white/50 mt-1 italic"
                    style={{ textShadow: "0 1px 6px rgba(0,0,0,0.5)" }}
                  >
                    {frame.subtitle}
                  </p>
                </div>

                {/* "Tap for story" hint */}
                <AnimatePresence>
                  {!flipped && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute top-3 right-3"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="px-2.5 py-1 rounded-full text-[10px] text-white/60 bg-black/40 backdrop-blur-sm border border-white/10"
                      >
                        tap for story ✨
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Story reveal panel */}
              <AnimatePresence>
                {flipped && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 sm:p-5 bg-gradient-to-b from-white/[0.03] to-transparent border-t border-white/5">
                      <p className="text-sm sm:text-base text-white/65 leading-relaxed font-light">
                        &ldquo;{frame.story}&rdquo;
                      </p>
                      <p className="text-[10px] text-white/20 mt-3">tap to close</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PhotoGallery() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax decorative elements
  const floatY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section className="py-14 sm:py-24 px-4" ref={containerRef}>
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-12 sm:mb-16 relative"
      >
        <p className="text-xs text-white/40 uppercase tracking-[0.3em] mb-3">
          little moments, big feelings
        </p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">
          Frames of Us
        </h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-sm text-white/30 mt-3 max-w-xs mx-auto"
        >
          every picture has a story we never told anyone
        </motion.p>
      </motion.div>

      {/* Floating decorative elements */}
      <div className="relative">
        <motion.div
          style={{ y: floatY }}
          className="absolute -top-10 left-[10%] text-3xl opacity-20 pointer-events-none hidden sm:block"
        >
          📸
        </motion.div>
        <motion.div
          style={{ y: floatY }}
          className="absolute -top-6 right-[15%] text-2xl opacity-15 pointer-events-none hidden sm:block"
        >
          🎞️
        </motion.div>

        {/* Photo grid — 2 columns on mobile, 2 on desktop */}
        <div className="max-w-2xl mx-auto grid grid-cols-2 gap-4 sm:gap-6">
          {FRAMES.map((frame, i) => (
            <FrameCard key={frame.id} frame={frame} index={i} />
          ))}
        </div>
      </div>

      {/* Bottom whisper */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-center text-xs text-white/20 mt-10 sm:mt-14"
      >
        our story, illustrated 💜
      </motion.p>
    </section>
  );
}
