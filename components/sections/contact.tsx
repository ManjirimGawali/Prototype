"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Address",
    value: "12 Palace Road, Lutyens Delhi\nNew Delhi 110011, India",
  },
  {
    icon: Phone,
    label: "Reservations",
    value: "+91 99999 99999",
  },
  {
    icon: Mail,
    label: "Email",
    value: "reservations@saffron.in",
  },
  {
    icon: Clock,
    label: "Opening Hours",
    value: "Lunch: 12:00 PM – 3:30 PM\nDinner: 7:00 PM – 11:00 PM\nOpen All Days",
  },
];

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="relative py-48 lg:py-72 overflow-hidden bg-[#0B0B0B]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24 lg:mb-32"
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <div className="h-px w-10 bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase">
              Find Us
            </span>
            <div className="h-px w-10 bg-[#D4AF37]" />
          </div>
          <h2 className="font-playfair text-5xl lg:text-7xl font-bold text-white mb-8">
            Get In <span className="text-gradient-gold">Touch</span>
          </h2>
          <p className="text-[#A8A8A8] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
            We look forward to welcoming you. For reservations and enquiries, reach us through
            any of the channels below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="rounded-[32px] overflow-hidden border border-white/[0.08] aspect-[4/3] shadow-2xl relative"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.2867!2d77.2090!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzUwLjAiTiA3N8KwMTInMzIuNCJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) saturate(0.8)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Saffron Restaurant Location"
            />
          </motion.div>

          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-8"
          >
            {CONTACT_INFO.map((info, i) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex gap-8 p-8 lg:p-12 bg-[#151515]/80 backdrop-blur-md border border-white/[0.08] rounded-[40px] hover:border-[#D4AF37]/40 transition-all duration-500 group luxury-shadow"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37]/20 transition-all duration-300">
                    <Icon size={24} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.2em] mb-2">{info.label}</p>
                    <p className="text-white text-base lg:text-lg font-medium leading-relaxed lg:leading-8 whitespace-pre-line">{info.value}</p>
                  </div>
                </motion.div>
              );
            })}

            {/* WhatsApp CTA */}
            <div className="pt-8">
              <motion.a
                href="https://wa.me/918855053985"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-3 w-full py-5 bg-gradient-to-r from-[#D4AF37] to-[#C89B3C] text-black font-bold text-base lg:text-lg rounded-full shadow-[0_15px_40px_rgba(212,175,55,0.25)] hover:shadow-[0_20px_60px_rgba(212,175,55,0.45)] transition-all duration-500"
              >
                <MessageCircle size={22} />
                Chat With Us on WhatsApp
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
