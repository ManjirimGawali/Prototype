"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Award, Star, BookOpen } from "lucide-react";

const PHILOSOPHY = [
  {
    icon: Award,
    title: "Our Story",
    desc: "Founded in 2009 by Chef Aryan Kapoor, Saffron was born from a dream to honour India's extraordinary culinary heritage while embracing the artistry of modern fine dining.",
  },
  {
    icon: BookOpen,
    title: "Culinary Philosophy",
    desc: "We believe that exceptional food demands exceptional ingredients. Every spice is sourced directly from the regions that made them legendary — saffron from Kashmir, cardamom from Kerala.",
  },
  {
    icon: Star,
    title: "Chef's Vision",
    desc: "Head Chef Aryan Kapoor trained under Michelin-starred mentors in Paris before returning to reimagine Indian cuisine. His philosophy: honour the tradition, elevate the experience.",
  },
];

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative py-56 overflow-hidden bg-[#0D0D0D]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0">
              <div className="absolute inset-0 rounded-3xl overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=1"
                  alt="Head Chef Aryan Kapoor"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1040px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-transparent to-transparent" />
              </div>

              {/* Chef name overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-playfair text-2xl font-bold text-white">Chef Aryan Kapoor</p>
                <p className="text-[#D4AF37] text-sm tracking-wide">Executive Head Chef & Founder</p>
              </div>

              {/* Decorative border */}
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl border-2 border-[#D4AF37]/30 pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-2xl border-2 border-[#D4AF37]/20 pointer-events-none" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.1 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase">
                Who We Are
              </span>
            </div>

            <h2 className="font-playfair text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              A Legacy of <span className="text-gradient-gold">Culinary</span> Excellence
            </h2>
            <br/>

            <p className="text-[#A8A8A8] text-base leading-relaxed mb-10">
              For over 15 years, Saffron has been synonymous with India&apos;s finest dining experience.
              We are not merely a restaurant — we are custodians of a culinary heritage that spans
              centuries and civilisations, brought to life each evening through the hands of
              our extraordinary team.
            </p>
            <br/>

            <div className="space-y-4">
              {PHILOSOPHY.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                    className="flex gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-[#D4AF37]/20 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37]/20 transition-all">
                      <Icon size={18} className="text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1.5">{item.title}</h3>
                      <p className="text-[#A8A8A8] text-sm leading-relaxed">{item.desc}</p>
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
