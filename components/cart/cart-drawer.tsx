"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, generateWhatsAppOrderMessage, openWhatsApp } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, clearCart } = useCartStore();
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleWhatsAppOrder = () => {
    const message = generateWhatsAppOrderMessage(items, total, customerName, phone);
    openWhatsApp(message);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60]"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-[#0F0F0F] border-l border-[#D4AF37]/20 z-[61] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-10 lg:p-12 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center">
                  <ShoppingBag size={16} className="text-[#D4AF37]" />
                </div>
                <div>
                  <h2 className="text-white font-playfair text-xl font-bold">Your Order</h2>
                  <p className="text-[#A8A8A8] text-xs">{itemCount} item{itemCount !== 1 ? "s" : ""}</p>
                </div>
              </div>
              <button
                onClick={closeCart}
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-[#A8A8A8] hover:text-white hover:border-white/30 transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 px-6">
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
                    <ShoppingBag size={36} className="text-[#D4AF37]/40" />
                  </div>
                  <p className="text-[#A8A8A8] text-center">Your cart is empty.</p>
                  <button
                    onClick={closeCart}
                    className="px-6 py-2 border border-[#D4AF37]/30 text-[#D4AF37] text-sm rounded-full hover:bg-[#D4AF37]/10 transition-all"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="p-8 lg:p-10 space-y-8">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex gap-6 p-7 bg-white/[0.03] border border-white/[0.06] rounded-[32px]"
                    >
                      {/* Image */}
                      <div className="relative w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-semibold truncate mb-1">{item.name}</p>
                        <p className="text-[#D4AF37] text-sm font-bold">{formatPrice(item.price)}</p>
                      </div>

                      {/* Quantity + Remove */}
                      <div className="flex flex-col items-end gap-2">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-[#A8A8A8] hover:text-red-400 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                        <div className="flex items-center gap-1.5 bg-white/5 rounded-full p-0.5">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37]/30 transition-colors"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="text-white text-xs font-bold w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37]/30 transition-colors"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Order Summary + Actions */}
            {items.length > 0 && (
              <div className="border-t border-white/[0.06] p-10 lg:p-12 space-y-8">
                {/* Customer info */}
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-[#A8A8A8] text-base focus:outline-none focus:border-[#D4AF37]/50"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-[#A8A8A8] text-base focus:outline-none focus:border-[#D4AF37]/50"
                  />
                </div>

                {/* Totals */}
                <div className="space-y-2 py-3 border-t border-white/[0.06]">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A8A8A8]">Subtotal</span>
                    <span className="text-white">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A8A8A8]">GST (5%)</span>
                    <span className="text-white">{formatPrice(gst)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold border-t border-white/[0.06] pt-2">
                    <span className="text-white">Total</span>
                    <span className="text-gradient-gold font-playfair text-xl">{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleWhatsAppOrder}
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-full transition-all duration-200"
                  >
                    <MessageCircle size={18} />
                    Order via WhatsApp
                  </motion.button>
                  <button
                    onClick={closeCart}
                    className="w-full py-3 border border-white/10 text-[#A8A8A8] hover:text-white text-sm rounded-full transition-all duration-200 hover:border-white/20"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
