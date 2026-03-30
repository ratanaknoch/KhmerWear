"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

const TESTIMONIALS = [
  {
    name: "Sophea L.",
    role: "Bride",
    text: "The contemporary Khmer costume I rented for my reception was absolutely stunning. The try-on feature helped me decide between three different options, and the size guide was incredibly accurate.",
    rating: 5,
  },
  {
    name: "Davina C.",
    role: "Cultural Photographer",
    text: "KhmerWear is my go-to for all heritage photoshoots. The Angkor era collection is the most authentic I've found in Siem Reap. The detailed styling notes were a lifesaver.",
    rating: 5,
  },
  {
    name: "Vireak M.",
    role: "Groom",
    text: "Smooth booking process and the costume shop partner had everything ready for us. Highly recommend giving this platform a try if you want a seamless traditional wedding experience.",
    rating: 5,
  },
];

export default function TestimonialSection() {
  return (
    <section id="testimonials" className="section-pad bg-[#08050a] relative overflow-hidden">
      {/* Decorative background lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#c9a84c" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <p className="text-[#c9a84c] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Community Stories</p>
          <h2
            className="font-display text-4xl md:text-5xl font-bold text-[#f5e6d3] mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Words from Our Clients
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="h-full glass-strong rounded-3xl p-8 relative group">
                {/* Quote Icon */}
                <div className="absolute -top-4 -right-2 text-[#c9a84c] opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                  <Quote className="w-20 h-20 rotate-180" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-[#e9c14e] fill-current" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-[#c8b5a0] text-sm leading-relaxed mb-8 relative z-10">
                  "{t.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[rgba(201,168,76,0.2)] border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c] font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="text-[#f5e6d3] font-bold text-sm tracking-wide">{t.name}</h4>
                    <p className="text-[#c9a84c] text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
