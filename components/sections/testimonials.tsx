"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };
  const next = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % TESTIMONIALS.length);
  };

  const active = TESTIMONIALS[current];

  return (
    <section className="relative pt-80 pb-56 overflow-hidden bg-[#0B0B0B]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#D4AF37]/3 blur-[120px] pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-12" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase">
              Guest Stories
            </span>
            <div className="h-px w-10 bg-[#D4AF37]" />
          </div>
          <h2 className="font-playfair text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
            What Our Guests <span className="text-gradient-gold">Say</span>
          </h2>
        </motion.div>
        <br/>

        {/* Main Testimonial Card */}
        <div className="flex justify-center items-center">
          <div className="max-w-4xl w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-12"
            >
              <div className="relative bg-gradient-to-br from-[#151515] to-[#0F0F0F] border border-[#D4AF37]/20 rounded-[40px] p-12 lg:p-16 overflow-hidden shadow-2xl">
                {/* Quote icon background */}
                <div className="absolute top-6 right-6 opacity-5">
                  <Quote size={120} className="text-[#D4AF37]" />
                </div>

                {/* Content */}
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={current}
                    custom={direction}
                    initial={{ opacity: 0, x: direction * 80 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -80 }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10 flex flex-col items-center text-center"
                  >
                    {/* Stars */}
                    <div className="flex gap-2 mb-6">
                      {Array.from({ length: active.rating }).map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                        >
                            <br/>
                          <Star size={10} className="text-[#D4AF37] fill-[#D4AF37]" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Review Text */}
                    <blockquote className="font-playfair text-lg lg:text-xl xl:text-2xl text-white font-medium leading-relaxed mb-12">
                      &ldquo;{active.review}&rdquo;
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#D4AF37]/40 flex-shrink-0"
                      >
                        <Image
                          src={active.avatar}
                          alt={active.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </motion.div>
                      <div>
                        <p className="text-white font-playfair font-bold text-sm">{active.name}</p>
                        <p className="text-[#D4AF37] text-xs font-medium">{active.designation}</p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Navigation & Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-8 mb-16"
        >
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#A8A8A8] hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all duration-200"
            aria-label="Previous review"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current ? "w-10 bg-[#D4AF37]" : "w-2 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to review ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#A8A8A8] hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all duration-200"
            aria-label="Next review"
          >
            <ChevronRight size={18} />
          </button>
        </motion.div>

        {/* Guest Selector Carousel */}
        <div className="flex justify-center gap-3 overflow-x-auto no-scrollbar pb-4">
          {TESTIMONIALS.map((t, i) => (
            <motion.button
              key={t.id}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
              whileHover={{ scale: 1.05 }}
              className={`flex items-center gap-4 px-8 py-5 rounded-2xl border transition-all duration-300 flex-shrink-0 ${
                i === current
                  ? "border-[#D4AF37]/60 bg-[#D4AF37]/15 shadow-lg"
                  : "border-white/[0.08] bg-white/[0.03] hover:border-[#D4AF37]/30 hover:bg-white/[0.06]"
              }`}
            >
              <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#D4AF37]/20">
                <Image src={t.avatar} alt={t.name} fill className="object-cover" sizes="36px" />
              </div>
              <div className="text-left">
                <p className="text-white text-xs font-semibold leading-tight">{t.name.split(" ")[0]}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
