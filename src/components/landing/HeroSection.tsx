"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

/* Floating particle */
function Particle({ style }: { style: React.CSSProperties }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-[#c9a84c]"
      style={style}
      animate={{ y: [-20, -80], opacity: [0.8, 0], scale: [1, 0] }}
      transition={{ duration: 3 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 4, ease: "easeOut" }}
    />
  );
}

/* Decorative temple arch SVG */
function TempleArch() {
  return (
    <svg
      viewBox="0 0 200 60"
      className="w-48 h-auto opacity-20 animate-pulse-gold"
      fill="none"
      stroke="#c9a84c"
      strokeWidth="1"
    >
      <path d="M10 60 Q10 20 100 10 Q190 20 190 60" />
      <path d="M30 60 Q30 30 100 22 Q170 30 170 60" />
      <path d="M50 60 Q50 40 100 34 Q150 40 150 60" />
      <line x1="100" y1="10" x2="100" y2="0" />
      <circle cx="100" cy="0" r="3" fill="#c9a84c" />
    </svg>
  );
}

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  style: {
    left: `${5 + Math.random() * 90}%`,
    bottom: `${10 + Math.random() * 30}%`,
    animationDelay: `${Math.random() * 5}s`,
  },
}));

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero">
      {/* Parallax glow orbs */}
      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-[rgba(139,26,59,0.18)] blur-[120px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-[rgba(201,168,76,0.07)] blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-[rgba(139,26,59,0.12)] blur-[80px]" />
      </motion.div>

      {/* Gold particles */}
      {particles.map((p) => (
        <Particle key={p.id} style={p.style} />
      ))}

      {/* Spinning ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[rgba(201,168,76,0.06)] animate-spin-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-[rgba(201,168,76,0.04)] animate-spin-slow pointer-events-none" style={{ animationDirection: "reverse", animationDuration: "30s" }} />

      <motion.div style={{ opacity }} className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-gold text-[#c9a84c] text-sm font-medium mb-8"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Authentic Khmer Heritage — Est. 802 AD
          <Sparkles className="w-3.5 h-3.5" />
        </motion.div>

        {/* Temple arch decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex justify-center mb-4"
        >
          <TempleArch />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Dress in the
          <br />
          <span className="text-gradient-gold">Soul of Cambodia</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="text-[#c8b5a0] text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Rent authentic Khmer traditional costumes from the Angkor era to modern royalty.
          Virtual try-on, seamless booking, delivered to your ceremony.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href="/costumes" className="btn-primary text-base px-8 py-4">
            Explore Costumes <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/try-on" className="btn-outline text-base px-8 py-4">
            <Sparkles className="w-4 h-4" /> Try On Virtually
          </Link>
        </motion.div>

        {/* Scroll nudge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 flex flex-col items-center gap-2 text-[#c8b5a0]/50 text-xs"
        >
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-[rgba(201,168,76,0.4)] to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
