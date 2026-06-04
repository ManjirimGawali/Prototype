"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Briefcase, Cake, Heart, Users } from "lucide-react";

const EVENTS = [
  {
    icon: Briefcase,
    title: "Corporate Events",
    desc: "Impress clients and teams with impeccably catered corporate lunches, board dinners, and business celebrations in our private suites.",
  },
  {
    icon: Cake,
    title: "Birthday Celebrations",
    desc: "Make it unforgettable with personalised menus, custom cakes, décor, and dedicated staff for your most special day.",
  },
  {
    icon: Heart,
    title: "Anniversary Dinners",
    desc: "Let us create a deeply personal experience — from rose-petal setups to a chef-curated tasting menu for two.",
  },
  {
    icon: Users,
    title: "Private Gatherings",
    desc: "Family reunions, social soirées, or intimate dinners for small groups — we tailor every detail to your vision.",
  },
];

export function PrivateDiningSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="private-dining" className="relative py-56 overflow-hidden">
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1"
          alt="Private dining room"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/85 to-[#0B0B0B]/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/50 via-transparent to-[#0B0B0B]" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <div className="h-px w-8 bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase">
                Exclusive Experiences
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-playfair text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            >
              Private <span className="text-gradient-gold">Dining</span> &amp; Events
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[#A8A8A8] text-base leading-relaxed mb-10 max-w-lg"
            >
              Our private dining rooms are sanctuaries of exclusivity, offering bespoke
              experiences for life&apos;s most meaningful moments. Each event is personally
              curated by our Events Director and Executive Chef.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {EVENTS.map((event, i) => {
                const Icon = event.icon;
                return (
                  <motion.div
                    key={event.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                    className="p-10 lg:p-12 rounded-[40px] bg-black/40 backdrop-blur-md border border-white/[0.08] hover:border-[#D4AF37]/40 transition-all duration-500 group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mb-8 group-hover:bg-[#D4AF37]/20 transition-all">
                      <Icon size={24} className="text-[#D4AF37]" />
                    </div>
                    <h3 className="text-white font-bold text-lg mb-4">{event.title}</h3>
                    <p className="text-[#A8A8A8] text-sm leading-relaxed">{event.desc}</p>
                  </motion.div>
                );
              })}
            </div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById("reservations")?.scrollIntoView({ behavior: "smooth" })}
              className="px-10 py-4 bg-gradient-to-r from-[#D4AF37] to-[#C89B3C] text-black font-semibold rounded-full hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300"
            >
              Enquire About Private Dining
            </motion.button>
          </div>

          {/* Right column intentionally empty to show background image on large screens */}
          <div className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
