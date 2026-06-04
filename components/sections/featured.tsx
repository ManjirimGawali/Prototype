"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Shield, Trophy, BookOpen, Sparkles } from "lucide-react";

const FEATURES = [
  { icon: Shield, label: "Private Dining", desc: "Bespoke private rooms for intimate occasions" },
  { icon: Trophy, label: "Award Winning Chefs", desc: "Recognized across India and internationally" },
  { icon: BookOpen, label: "Signature Recipes", desc: "Heritage recipes elevated for modern palates" },
  { icon: Sparkles, label: "Luxury Ambience", desc: "Every detail curated for the finest experience" },
];

export function FeaturedSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-56 overflow-hidden bg-[#0D0D0D]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B] to-[#0D0D0D]" />

      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] lg:aspect-[3/4]">
              <Image
                src="https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?auto=compress&cs=tinysrgb&w=900&h=1200&dpr=1"
                alt="Saffron fine dining interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/60 via-transparent to-transparent" />
            </div>

            {/* Floating Badge */}
            {/* <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-[#151515] border border-[#D4AF37]/30 rounded-2xl p-5 shadow-2xl backdrop-blur-sm"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C89B3C] flex items-center justify-center flex-shrink-0">
                  <Trophy size={24} className="text-black" />
                </div>
                <div>
                  <p className="text-white font-bold text-lg font-playfair">Best Restaurant</p>
                  <p className="text-[#D4AF37] text-xs tracking-wider">India Food Awards 2024</p>
                </div>
              </div>
            </motion.div> */}

            {/* Gold accent border */}
            <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl border-2 border-[#D4AF37]/30 pointer-events-none" />
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <div className="h-px w-8 bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase">
                Our Philosophy
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-playfair text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.1] mb-6"
            >
              Crafted For{" "}
              <span className="text-gradient-gold">Extraordinary</span>
              {" "}Moments
            </motion.h2>
             <br/>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-[#A8A8A8] text-base leading-relaxed mb-10 max-w-lg"
            >
              At Saffron, every plate tells a story — of ancient spice routes, of grandmothers&apos; recipes
              refined across generations, and of our master chefs&apos; relentless pursuit of perfection.
              We source only the finest ingredients, from saffron harvested in Pampore, Kashmir to
              lamb raised in the Himalayan foothills.
            </motion.p>
             <br/>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FEATURES.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#D4AF37]/20 transition-all duration-300 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37]/20 transition-all duration-300">
                      <Icon size={16} className="text-[#D4AF37]" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm mb-0.5">{feature.label}</p>
                      <p className="text-[#A8A8A8] text-xs leading-relaxed">{feature.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
