"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { SIGNATURE_DISHES } from "@/lib/data";

export function SignatureDishesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-56 overflow-hidden bg-[#0B0B0B]">
      {/* Background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <div className="h-px w-10 bg-[#D4AF37]" />
            
            <span className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase">
              Culinary Heritage
            </span>
            <div className="h-px w-10 bg-[#D4AF37]" />
          </div>
          <h2 className="font-playfair text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-5">
            Signature <span className="text-gradient-gold">Creations</span>
          </h2>
          <br/>
          {/* <p className="text-[#A8A8A8] text-base max-w-xl mx-auto leading-relaxed">
            Each dish is a story — centuries of tradition reimagined by the hands of master chefs who have devoted theirlives to the art of Indian cooking.
            </p>
            <br/> */}
        </motion.div>

        {/* Dishes Grid */}
        <div className="space-y-6">
          {/* Row 1: 2 large cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SIGNATURE_DISHES.slice(0, 2).map((dish, i) => (
              <DishCard key={dish.id} dish={dish} index={i} large isInView={isInView} />
            ))}
          </div>
          {/* Row 2: 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SIGNATURE_DISHES.slice(2, 5).map((dish, i) => (
              <DishCard key={dish.id} dish={dish} index={i + 2} isInView={isInView} />
            ))}
          </div>
          {/* Row 3: 1 large card */}
          <div className="grid grid-cols-1">
            <DishCard dish={SIGNATURE_DISHES[5]} index={5} wide isInView={isInView} />
          </div>
        </div>
      </div>
    </section>
  );
}

function DishCard({
  dish,
  index,
  large,
  wide,
  isInView,
}: {
  dish: (typeof SIGNATURE_DISHES)[0];
  index: number;
  large?: boolean;
  wide?: boolean;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`group relative rounded-[40px] overflow-hidden cursor-pointer ${
        large ? "aspect-[4/3]" : wide ? "aspect-[16/6] md:aspect-[16/5]" : "aspect-[3/4]"
      }`}
    >
      <Image
        src={dish.image}
        alt={dish.name}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />

      {/* Base overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/30 to-transparent" />

      {/* Hover gold border glow */}
      <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-[#D4AF37]/60 transition-all duration-500" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-[#0B0B0B]/80 to-transparent" />

      {/* Tag */}
      <div className="absolute top-5 left-5">
        <span className="px-3 py-1 bg-[#D4AF37]/90 text-black text-xs font-bold rounded-full backdrop-blur-sm tracking-wide">
          {dish.tag}
        </span>
      </div>

      {/* Content */}
      <div className="absolute bottom-5 left-5 right-0 p-8 lg:p-12">
        <p className="text-[#D4AF37] text-xs font-medium tracking-widest uppercase mb-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
          {dish.subtitle}
        </p>
        <h3 className="font-playfair text-3xl lg:text-4xl font-bold text-white mb-3">{dish.name}</h3>
        {/* <p className="text-[#A8A8A8] text-sm leading-relaxed max-w-md opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75">
          {dish.description}
        </p> */}
      </div>
    </motion.div>
  );
}
