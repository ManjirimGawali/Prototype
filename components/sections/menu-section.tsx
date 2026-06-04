"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Plus, Leaf, ChefHat, Flame } from "lucide-react";
import { MENU_ITEMS, MENU_CATEGORIES } from "@/lib/data";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import type { MenuItemData } from "@/lib/data";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "vegetarian", label: "Vegetarian" },
  { id: "nonveg", label: "Non-Veg" },
  { id: "popular", label: "Popular" },
  { id: "chef", label: "Chef Special" },
];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeFilter, setActiveFilter] = useState("all");
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { addItem, openCart } = useCartStore();

  const filtered = MENU_ITEMS.filter((item) => {
    const catMatch = activeCategory === "all" || item.category === activeCategory;
    let filterMatch = true;
    if (activeFilter === "vegetarian") filterMatch = item.is_vegetarian;
    if (activeFilter === "nonveg") filterMatch = !item.is_vegetarian;
    if (activeFilter === "popular") filterMatch = item.is_popular;
    if (activeFilter === "chef") filterMatch = item.is_chef_special;
    return catMatch && filterMatch;
  });

  const handleAddToCart = (item: MenuItemData) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      image: item.image,
    });
    openCart();
  };

  return (
    <section id="menu" className="relative py-56 overflow-hidden bg-[#0D0D0D]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <div className="h-px w-10 bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase">
              A World of Flavour
            </span>
            <div className="h-px w-10 bg-[#D4AF37]" />
          </div>
          <h2 className="font-playfair text-5xl lg:text-6xl font-bold text-white mb-4">
            Our <span className="text-gradient-gold">Menu</span>
          </h2>
    
          {/* <p className="text-[#A8A8A8] text-base max-w-lg mx-auto">
            Explore a curated selection of India&apos;s finest culinary traditions, each dish
            prepared with the highest quality ingredients.
          </p> */}
        </motion.div>
        <br/>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6 justify-center flex-wrap"
        >
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeCategory === cat.id
                  ? "bg-gradient-to-r from-[#D4AF37] to-[#C89B3C] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                  : "bg-white/5 border border-white/10 text-[#A8A8A8] hover:border-[#D4AF37]/30 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>
         <br/>
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-10 justify-center flex-wrap"
        >
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                activeFilter === filter.id
                  ? "bg-[#D4AF37]/20 border border-[#D4AF37]/60 text-[#D4AF37]"
                  : "bg-white/3 border border-white/8 text-[#A8A8A8] hover:text-white"
              }`}
            >
              {filter.id === "vegetarian" && <Leaf size={11} />}
              {filter.id === "chef" && <ChefHat size={11} />}
              {filter.id === "popular" && <Flame size={11} />}
              {filter.label}
            </button>
          ))}
        </motion.div>
         <br/>
        {/* Menu Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filtered.map((item, i) => (
            <MenuCard
              key={item.id}
              item={item}
            //   index={i}
              onAddToCart={() => handleAddToCart(item)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[#A8A8A8] text-lg">No dishes found for the selected filters.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function MenuCard({
  item,
  onAddToCart,
}: {
  item: MenuItemData;
  onAddToCart: () => void;
}) {
  return (
    <div className="bg-[#151515] border border-white/10 rounded-2xl overflow-hidden">
      
      {/* Image */}
      <div className="relative h-[220px] w-full">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-2xl font-bold text-white mb-4">
          {item.name}
        </h3>

        <div className="flex items-center justify-between">
          <span className="text-[#D4AF37] text-xl font-semibold">
            {formatPrice(item.price)}
          </span>

          <button
            onClick={onAddToCart}
            className="
              px-5
              py-2
              bg-[#D4AF37]
              text-black
              rounded-full
              font-medium
            "
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}
