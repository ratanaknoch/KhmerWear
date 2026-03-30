"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ERAS = [
  {
    id: "angkor",
    era: "802 – 1431 AD",
    title: "Angkor Empire",
    subtitle: "Devata & Apsara",
    description:
      "Ornate silk sampots adorned with intricate gold threading, worn by temple dancers and royal court members during Cambodia's golden age.",
    color: "#c9a84c",
    accent: "from-[#1a1005] to-[#0f0a00]",
    border: "rgba(201,168,76,0.25)",
    tag: "Most Popular",
  },
  {
    id: "post-angkor",
    era: "1431 – 1863 AD",
    title: "Post-Angkor Period",
    subtitle: "Royal & Noble",
    description:
      "Refined ceremonial garments with Vietnamese and Thai influences — deep indigos, crimson silks, and elaborate headdresses for Cambodian aristocracy.",
    color: "#8b1a3b",
    accent: "from-[#150510] to-[#0a0308]",
    border: "rgba(139,26,59,0.3)",
    tag: "Royal Collection",
  },
  {
    id: "colonial",
    era: "1863 – 1953 AD",
    title: "Colonial Modernism",
    subtitle: "Cultural Fusion",
    description:
      "A unique blend of traditional Khmer weaving with French-era tailoring. Perfect for colonial-themed photoshoots and heritage events.",
    color: "#7a6ca0",
    accent: "from-[#0d0a18] to-[#080610]",
    border: "rgba(122,108,160,0.25)",
    tag: "Rare",
  },
  {
    id: "contemporary",
    era: "1993 – Present",
    title: "Contemporary Khmer",
    subtitle: "Modern Royalty",
    description:
      "Modern interpretations of classical Khmer attire — lighter fabrics, updated silhouettes, and vibrant colours suitable for weddings and festivals.",
    color: "#d97c4c",
    accent: "from-[#150a05] to-[#0a0603]",
    border: "rgba(217,124,76,0.25)",
    tag: "Wedding Favourite",
  },
];

const fadeUp: any = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function EraSection() {
  return (
    <section id="eras" className="section-pad bg-[#07040a] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-[rgba(201,168,76,0.3)] to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <p className="text-[#c9a84c] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Through the Ages
          </p>
          <h2
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#f5e6d3] mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Explore Historical Eras
          </h2>
          <p className="text-[#c8b5a0] text-lg max-w-xl mx-auto">
            Over 1,200 years of Khmer civilization — each era with its own distinct costume tradition.
          </p>
        </motion.div>

        {/* Era Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ERAS.map((era, i) => (
            <motion.div
              key={era.id}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Link href={`/costumes?era=${era.id}`}>
                <div
                  className={`card-hover relative group rounded-2xl bg-gradient-to-b ${era.accent} p-6 h-full min-h-[340px] flex flex-col justify-between overflow-hidden cursor-pointer`}
                  style={{ border: `1px solid ${era.border}` }}
                >
                  {/* Tag */}
                  <span
                    className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 w-fit"
                    style={{
                      background: `${era.color}20`,
                      color: era.color,
                      border: `1px solid ${era.color}40`,
                    }}
                  >
                    {era.tag}
                  </span>

                  {/* Costume placeholder box */}
                  <div
                    className="w-full aspect-[3/4] rounded-xl mb-5 flex items-center justify-center text-[#c8b5a0]/20 text-xs font-medium border border-dashed"
                    style={{ borderColor: `${era.color}30`, background: `${era.color}08` }}
                  >
                    <div className="text-center">
                      <div className="w-16 h-20 mx-auto mb-2 rounded-lg" style={{ background: `${era.color}15` }} />
                      <span style={{ color: `${era.color}60` }}>Costume Photo</span>
                    </div>
                  </div>

                  {/* Text */}
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.15em] uppercase mb-1" style={{ color: `${era.color}90` }}>
                      {era.era}
                    </p>
                    <h3 className="text-[#f5e6d3] font-bold text-lg leading-tight mb-1">{era.title}</h3>
                    <p className="text-sm font-medium mb-3" style={{ color: era.color }}>{era.subtitle}</p>
                    <p className="text-[#c8b5a0] text-xs leading-relaxed">{era.description}</p>
                  </div>

                  {/* Arrow on hover */}
                  <div
                    className="mt-4 flex items-center gap-1.5 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: era.color }}
                  >
                    Browse collection <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>

                  {/* Glow on hover */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    style={{ boxShadow: `inset 0 0 40px ${era.color}10` }}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10 text-center"
        >
          <Link href="/costumes" className="btn-outline">
            View All Costumes <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
