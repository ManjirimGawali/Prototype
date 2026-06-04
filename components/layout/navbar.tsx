"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { useCartStore } from "@/store/cart-store";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
 // { label: "Private Dining", href: "#private-dining" },
  { label: "Reservations", href: "#reservations" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const { openCart, itemCount } = useCartStore();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    setSearchOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  if (!mounted) return null;

  const handleSearch = () => {
    if (searchQuery.trim()) {
      const menuSection = document.getElementById("menu");
      if (menuSection) {
        menuSection.scrollIntoView({ behavior: "smooth" });
        setSearchOpen(false);
        setSearchQuery("");
      }
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0B0B0B]/90 backdrop-blur-2xl border-b border-[#D4AF37]/30 shadow-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => scrollTo("#home")}
            >
              <div className="w-10 h-10 rounded-full border-2 border-[#D4AF37] flex items-center justify-center bg-[#D4AF37]/10">
                <span className="text-[#D4AF37] font-playfair font-bold text-lg leading-none">S</span>
              </div>
              <div>
                <p className="font-playfair text-xl font-bold text-white tracking-wide leading-none">
                  Saffron
                </p>
                <p className="text-[10px] text-[#D4AF37] tracking-[0.25em] uppercase font-inter font-medium">
                  Fine Dining
                </p>
              </div>
            </motion.div>

            {/* Center Nav Links */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="relative text-sm font-inter font-medium text-[#A8A8A8] hover:text-white transition-colors duration-200 group py-1"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-[#D4AF37] to-[#F5D17A] group-hover:w-full transition-all duration-300" />
                </button>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="hidden md:flex w-9 h-9 rounded-full border border-white/10 items-center justify-center text-[#A8A8A8] hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all duration-200"
                aria-label="Search"
              >
                <Search size={16} />
              </button>

              <button
                onClick={openCart}
                className="relative flex w-9 h-9 rounded-full border border-white/10 items-center justify-center text-[#A8A8A8] hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all duration-200"
                aria-label="Cart"
              >
                <ShoppingCart size={16} />
                <AnimatePresence>
                  {itemCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-[#D4AF37] rounded-full text-[10px] font-bold text-black flex items-center justify-center"
                    >
                      {itemCount > 9 ? "9+" : itemCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  onClick={() => scrollTo("#reservations")}
  className="
    hidden md:flex
    items-center
    justify-center
    h-[34px]
    min-w-[120px]
    px-20
    rounded-full
    bg-gradient-to-r
    from-[#D4AF37]
    via-[#F5D17A]
    to-[#C89B3C]
    text-black
    font-bold
    text-lg
    tracking-[0.08em]
    shadow-[0_15px_45px_rgba(212,175,55,0.3)]
  "
>
  Book Table
</motion.button>
              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden flex w-9 h-9 rounded-full border border-white/10 items-center justify-center text-white"
                aria-label="Menu"
              >
                {mobileOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="pb-4"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Search menu items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    className="flex-1 px-4 py-2 bg-white/5 border border-[#D4AF37]/30 rounded-full text-white text-sm placeholder-[#A8A8A8]/50 focus:outline-none focus:border-[#D4AF37] transition-all"
                    autoFocus
                  />
                  <button
                    onClick={handleSearch}
                    className="px-4 py-2 bg-[#D4AF37] text-black font-semibold text-sm rounded-full hover:shadow-lg transition-all"
                  >
                    Search
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <div className="absolute right-0 top-0 bottom-0 w-[400px] bg-[#0F0F0F] border-l border-[#D4AF37]/20 p-12 lg:p-16 flex flex-col gap-10">
              <div className="flex items-center justify-between pt-4">
                <p className="font-playfair text-xl font-bold text-white">Navigation</p>
                <button onClick={() => setMobileOpen(false)}>
                  <X size={20} className="text-[#A8A8A8]" />
                </button>
              </div>
              <div className="h-px bg-[#D4AF37]/20" />
              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => scrollTo(link.href)}
                    className="text-left py-3 px-4 rounded-xl text-[#A8A8A8] hover:text-white hover:bg-white/5 font-medium transition-all duration-200"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </nav>
              <div className="mt-auto">
                <button
                  onClick={() => scrollTo("#reservations")}
                  className="w-full min-h-[60px] py-4 bg-gradient-to-r from-[#D4AF37] via-[#F5D17A] to-[#C89B3C] text-black font-bold text-lg rounded-full shadow-[0_10px_25px_rgba(212,175,55,0.2)]"
                >
                  Book A Table
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
