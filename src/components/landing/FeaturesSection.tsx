"use client";

import { motion } from "framer-motion";
import { Shirt, Sparkles, CalendarCheck, MapPin, Ruler, Camera } from "lucide-react";

const FEATURES = [
  {
    icon: Shirt,
    title: "Curated Costume Catalog",
    description:
      "Browse hundreds of authentic Khmer costumes organised by historical era, gender, occasion, and style — with detailed photos and descriptions.",
    color: "#c9a84c",
  },
  {
    icon: Sparkles,
    title: "Virtual Photo Try-On",
    description:
      "Upload your photo and see yourself in any costume before you rent. Our AI overlay system provides a realistic preview in seconds.",
    color: "#8b1a3b",
  },
  {
    icon: CalendarCheck,
    title: "Easy Online Booking",
    description:
      "Select your costume, pick up date, duration, and preferred shop. Real-time availability, instant price calculation, email confirmation.",
    color: "#d97c4c",
  },
  {
    icon: MapPin,
    title: "Interactive Shop Map",
    description:
      "Discover partner costume shops near famous temples and landmarks across Cambodia using our interactive Leaflet.js map.",
    color: "#7a6ca0",
  },
  {
    icon: Ruler,
    title: "Smart Size Guide",
    description:
      "Not sure of your size? Enter your measurements and our size recommender will suggest the perfect fit from our size chart.",
    color: "#5a9e8a",
  },
  {
    icon: Camera,
    title: "Photo-Ready Styling",
    description:
      "Every rental includes styling notes and accessory suggestions to ensure you look photograph-perfect for your event or ceremony.",
    color: "#c9a84c",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="section-pad relative overflow-hidden" style={{ background: "linear-gradient(180deg, #07040a 0%, #08050a 100%)" }}>
      {/* Background orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[rgba(139,26,59,0.06)] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <p className="text-[#c9a84c] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Everything You Need</p>
          <h2
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#f5e6d3] mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            The Complete Rental Experience
          </h2>
          <p className="text-[#c8b5a0] text-lg max-w-xl mx-auto">
            From discovery to dressed — KhmerWear makes every step effortless.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="group card-hover glass rounded-2xl p-7 h-full">
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                    style={{ background: `${feat.color}18`, border: `1px solid ${feat.color}30` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: feat.color }} strokeWidth={1.75} />
                  </div>

                  <h3 className="text-[#f5e6d3] font-bold text-lg mb-3 group-hover:text-[#c9a84c] transition-colors duration-300">
                    {feat.title}
                  </h3>
                  <p className="text-[#c8b5a0] text-sm leading-relaxed">{feat.description}</p>

                  {/* Bottom line on hover */}
                  <div
                    className="mt-5 h-px w-0 group-hover:w-full transition-all duration-500"
                    style={{ background: `linear-gradient(90deg, ${feat.color}, transparent)` }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
