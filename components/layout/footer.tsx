"use client";

import { motion } from "framer-motion";
import { Instagram, Facebook, MessageCircle, Mail, MapPin, Phone } from "lucide-react";

const FOOTER_LINKS = {
  "Quick Links": ["Home", "Menu", "Gallery", "Private Dining", "Reservations"],
  "Dining": ["Signature Dishes", "Chef's Table", "Tasting Menu", "Wine Cellar", "Bar Menu"],
  "Company": ["About Us", "Our Chefs", "Awards", "Press", "Careers"],
};

export function Footer() {
  return (
    <footer className="bg-[#080808] relative pt-72 lg:pt-80 pb-20">
      {/* Luxury Section Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl px-6">
        <div className="relative h-px w-full bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent">
          <div className="absolute inset-0 bg-[#D4AF37]/10 blur-sm" />
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 lg:gap-24 mb-48">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full border-2 border-[#D4AF37] flex items-center justify-center bg-[#D4AF37]/10">
                <span className="text-[#D4AF37] font-playfair font-bold text-xl">S</span>
              </div>
              <div>
                <p className="font-playfair text-2xl font-bold text-white">Saffron</p>
                <p className="text-[10px] text-[#D4AF37] tracking-[0.25em] uppercase font-medium">
                  Luxury Fine Dining
                </p>
              </div>
            </div>
            <p className="text-[#A8A8A8] text-base leading-relaxed mb-12 max-w-sm">
              Where centuries of culinary heritage meet contemporary elegance. An unforgettable dining
              experience crafted for the most discerning palates.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Instagram, label: "Instagram", href: "#" },
                { icon: Facebook, label: "Facebook", href: "#" },
                { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/919999999999" },
              ].map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#A8A8A8] hover:text-[#D4AF37] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all duration-200"
                  aria-label={label}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-bold text-sm mb-10 tracking-[0.2em] uppercase">
                {title}
              </h4>
              <ul className="space-y-8">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[#A8A8A8] text-sm hover:text-[#D4AF37] transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="bg-[#111111] border border-[#D4AF37]/20 rounded-[48px] p-10 lg:p-16 mb-40 min-h-[220px] lg:min-h-[320px] shadow-2xl relative overflow-hidden group flex items-center">
          <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-transparent pointer-events-none" />
          <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 relative z-10">
            <div className="text-center lg:text-left flex-1">
              <h3 className="font-playfair text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Join Our Exclusive Circle
              </h3>
              <p className="text-[#A8A8A8] text-base lg:text-xl max-w-2xl leading-relaxed">
                Receive invitations to private dinners, seasonal menus, and chef&apos;s table events.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-5 w-full lg:w-auto lg:min-w-[500px]">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-8 py-5 bg-white/5 border border-white/10 rounded-full text-white placeholder-[#A8A8A8] text-lg focus:outline-none focus:border-[#D4AF37]/50 transition-all"
              />
              <button className="px-12 py-5 bg-gradient-to-r from-[#D4AF37] to-[#C89B3C] text-black font-bold text-lg rounded-full whitespace-nowrap shadow-[0_15px_45px_rgba(212,175,55,0.25)] hover:shadow-[0_20px_60px_rgba(212,175,55,0.45)] transition-all active:scale-95">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Contact Info Row */}
        <div className="flex flex-wrap gap-10 lg:gap-24 mb-32 justify-center md:justify-start">
          {[
            { icon: MapPin, text: "12 Palace Road, Lutyens Delhi, New Delhi 110011" },
            { icon: Phone, text: "+91 99999 99999" },
            { icon: Mail, text: "reservations@saffron.in" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-5 text-[#A8A8A8] text-lg group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#D4AF37]/10 transition-colors">
                <Icon size={18} className="text-[#D4AF37] flex-shrink-0" />
              </div>
              <span>{text}</span>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="h-px bg-white/5 mb-16" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <p className="text-[#A8A8A8] text-sm">
            © {new Date().getFullYear()} Saffron Luxury Fine Dining. All rights reserved.
          </p>
          <div className="flex gap-8 lg:gap-12">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#A8A8A8] text-sm hover:text-[#D4AF37] transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
