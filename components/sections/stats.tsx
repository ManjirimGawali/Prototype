"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Users, UtensilsCrossed, Award } from "lucide-react";

const STATS = [
  {
    icon: Star,
    value: "4.8+",
    label: "Guest Rating",
    desc: "Consistently rated across all platforms",
  },
  {
    icon: Users,
    value: "5,000+",
    label: "Happy Guests",
    desc: "Memorable experiences created",
  },
  {
    icon: UtensilsCrossed,
    value: "50+",
    label: "Signature Dishes",
    desc: "Crafted by our master chefs",
  },
  {
    icon: Award,
    value: "15+",
    label: "Years of Excellence",
    desc: "Serving India's finest since 2009",
  },
];

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stats" className="relative py-32 lg:py-48 overflow-hidden bg-[#0B0B0B]">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#D4AF37]/5 blur-[160px] pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12" ref={ref}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.12, ease: "easeOut" }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="relative group"
              >
                <div className="relative min-h-[240px] lg:min-h-[280px] flex flex-col items-center justify-center text-center p-8 lg:p-10 rounded-[40px] bg-[#151515]/40 backdrop-blur-xl border border-white/[0.08] hover:border-[#D4AF37]/40 transition-all duration-500 overflow-hidden shadow-2xl">
                  {/* Glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mb-6 group-hover:bg-[#D4AF37]/20 transition-all duration-500 group-hover:scale-110">
                    <Icon size={28} className="text-[#D4AF37]" />
                  </div>

                  {/* Value */}
                  <div className="font-playfair text-4xl lg:text-5xl font-bold mb-2">
                    <span className="text-gradient-gold">{stat.value}</span>
                  </div>

                  {/* Label */}
                  <p className="text-white font-bold text-base mb-2 tracking-wide uppercase font-inter">{stat.label}</p>
                  <p className="text-[#A8A8A8] text-sm leading-relaxed max-w-[200px] font-inter font-light">{stat.desc}</p>

                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent group-hover:via-[#D4AF37]/70 transition-all duration-700" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Section Divider */}
      <div className="max-w-7xl mx-auto px-6 mt-32 lg:mt-48">
        <div className="relative h-px w-full bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent">
          <div className="absolute inset-0 bg-[#D4AF37]/20 blur-md" />
        </div>
      </div>
    </section>
  );
}
