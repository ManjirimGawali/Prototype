"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Users, MessageCircle, ChevronDown, X, CheckCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { generateWhatsAppReservationMessage, openWhatsApp } from "@/lib/utils";

const OCCASIONS = [
  "Birthday Celebration",
  "Anniversary Dinner",
  "Business Lunch",
  "Corporate Event",
  "Proposal",
  "Family Gathering",
  "Other",
];

const TIME_SLOTS = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM",
];

interface FormData {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  specialRequests: string;
}

export function ReservationsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    occasion: "",
    specialRequests: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time) return;
    setLoading(true);

    try {
      await supabase.from("reservations").insert({
        customer_name: form.name,
        phone: form.phone,
        date: form.date,
        time: form.time,
        guests: parseInt(form.guests),
        occasion: form.occasion,
        special_requests: form.specialRequests,
      });

      const message = generateWhatsAppReservationMessage(form);
      openWhatsApp(message);
      setSuccess(true);
      setTimeout(() => {
        setShowModal(false);
        setSuccess(false);
        setForm({ name: "", phone: "", date: "", time: "", guests: "2", occasion: "", specialRequests: "" });
      }, 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="reservations" className="relative mt-24 lg:mt-32 pt-72 lg:pt-80 pb-40 lg:pb-56 overflow-hidden bg-[#0B0B0B]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-[#D4AF37]/3 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-24 lg:mb-32">
        <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 lg:gap-48 items-start">
          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="h-px w-8 bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs font-semibold tracking-[0.3em] uppercase">
                Reserve a Table
              </span>
            </div>
            <h2 className="font-playfair text-5xl lg:text-7xl xl:text-8xl font-bold text-white mb-20 leading-[1.1]">
              Begin Your <span className="text-gradient-gold">Journey</span>
            </h2>
            <br/>
            <p className="text-[#A8A8A8] text-base lg:text-lg leading-8 mb-20 max-w-xl">
              Reserve your table for an evening of extraordinary flavours, impeccable service,
              and memories that will last a lifetime. Our team will personally confirm your reservation.
            </p>
             <br/>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-8 mb-16 max-w-md">
              <div>
                <h3 className="text-3xl font-bold text-[#D4AF37]">5000+</h3>
                <p className="text-xs text-[#A8A8A8] uppercase tracking-wider">
                  Guests
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#D4AF37]">4.9</h3>
                <p className="text-xs text-[#A8A8A8] uppercase tracking-wider">
                  Rating
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#D4AF37]">24/7</h3>
                <p className="text-xs text-[#A8A8A8] uppercase tracking-wider">
                  Support
                </p>
              </div>
            </div>
            <br/>
            
            {/* Hours - Separated */}
            <div className="space-y-8 mb-20">
              {[
                { icon: Clock, label: "Lunch", time: "12:00 PM – 3:30 PM" },
                { icon: Clock, label: "Dinner", time: "7:00 PM – 11:00 PM" },
                { icon: Calendar, label: "Open", time: "All Days of the Week" },
              ].map(({ icon: Icon, label, time }) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex items-center gap-8 p-10 rounded-[40px] border border-white/[0.05] hover:border-[#D4AF37]/20 hover:bg-white/[0.02] transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-all">
                    <Icon size={16} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{label}</p>
                    <p className="text-[#A8A8A8] text-xs">{time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Premium Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:pt-8"
          >
            <div className="
              rounded-[32px]
              border border-[#D4AF37]/20
              p-14 lg:p-20
              bg-gradient-to-br
              from-[#D4AF37]/5
              to-transparent
              backdrop-blur-sm
            ">
              <div className="space-y-10">
                <div>
                  <h3 className="font-playfair text-5xl lg:text-6xl font-bold text-white mb-6">Why Book With Us</h3>
                  <p className="text-[#A8A8A8] text-lg leading-8 mb-12">
                    Experience our world-class service and premium dining in an intimate setting tailored just for you.
                  </p>
                </div>

                <div className="space-y-8 mt-10">
                  {[
                    { title: "Personalized Service", desc: "Dedicated staff assigned to ensure a seamless dining experience." },
                    { title: "Chef's Menu", desc: "Curated selections crafted by master chefs for your table." },
                    { title: "Exclusive Ambience", desc: "Luxury décor and atmosphere designed for exclusivity." },
                    { title: "Instant Confirmation", desc: "Receive immediate booking confirmation via WhatsApp." },
                  ].map(({ title, desc }, i) => (
                    <motion.div
                      key={title}
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.6 + i * 0.08 }}
                      className="flex items-start gap-5 py-4 border-b border-white/[0.05] last:border-0"
                    >
                      <CheckCircle className="text-[#D4AF37] mt-1" size={24} />
                      <div>
                        <h4 className="text-xl font-semibold text-white mb-2">{title}</h4>
                        <p className="text-[#A8A8A8] leading-7">{desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Decorative corner */}
              <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full border border-[#D4AF37]/20" />
            </div>

            {/* Moved CTA Button */}
            <div className="mt-14 flex justify-center">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowModal(true)}
                className="
                  w-full
                  max-w-[340px]
                  flex
                  items-center
                  justify-center
                  gap-3
                  px-12
                  py-6
                  rounded-full
                  text-lg
                  font-semibold
                  bg-gradient-to-r
                  from-[#D4AF37]
                  to-[#C89B3C]
                  text-black
                  shadow-[0_15px_50px_rgba(212,175,55,0.35)]
                  hover:shadow-[0_20px_70px_rgba(212,175,55,0.55)]
                  transition-all
                  duration-500
                "
              >
                <Calendar size={22} />
                Reserve Your Table
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Reservation Modal */}
      <ReservationModal
        open={showModal}
        onClose={() => {
          setShowModal(false);
          setSuccess(false);
          setForm({ name: "", phone: "", date: "", time: "", guests: "2", occasion: "", specialRequests: "" });
        }}
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        loading={loading}
        success={success}
      />
    </section>
  );
}

function ReservationModal({
  open,
  onClose,
  form,
  handleChange,
  handleSubmit,
  loading,
  success,
}: {
  open: boolean;
  onClose: () => void;
  form: FormData;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  loading: boolean;
  success: boolean;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60]"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[61] w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-[#0F0F0F] border border-[#D4AF37]/20 rounded-[48px] p-14 lg:p-20 shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-16">
                <div>
                  <h2 className="font-playfair text-3xl font-bold text-white">Reserve Your Table</h2>
                  <p className="text-[#A8A8A8] text-xs mt-1 tracking-wide">Experience Saffron's finest</p>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#A8A8A8] hover:text-white hover:border-white/30 transition-all"
                >
                  <X size={18} />
                </button>
              </div>

              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <motion.div
                    animate={{ scale: [0.8, 1.1, 1] }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C89B3C] flex items-center justify-center mx-auto mb-6"
                  >
                    <MessageCircle size={32} className="text-black" />
                  </motion.div>
                  <h3 className="font-playfair text-2xl font-bold text-white mb-2">Request Sent!</h3>
                  <p className="text-[#A8A8A8] text-sm">
                    Your reservation has been sent via WhatsApp. Our team will confirm shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <InputField
                      label="Full Name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                    />
                    <InputField
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 00000 00000"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <InputField
                      label="Preferred Date"
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={handleChange}
                      required
                    />
                    <SelectField
                      label="Preferred Time"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      options={TIME_SLOTS}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                      <label className="block text-[#A8A8A8] text-xs uppercase tracking-wider font-medium mb-2">
                        Number of Guests
                      </label>
                      <div className="flex items-center gap-2 px-5 py-4 bg-white/5 border border-white/10 rounded-xl">
                        <Users size={14} className="text-[#D4AF37]" />
                        <select
                          name="guests"
                          value={form.guests}
                          onChange={handleChange}
                          className="flex-1 bg-transparent text-white text-sm focus:outline-none"
                          style={{ colorScheme: "dark" }}
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                            <option key={n} value={n} className="bg-[#0F0F0F]">
                              {n} Guest{n !== 1 ? "s" : ""}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <SelectField
                      label="Occasion (Optional)"
                      name="occasion"
                      value={form.occasion}
                      onChange={handleChange}
                      options={OCCASIONS}
                    />
                  </div>

                  <div>
                    <label className="block text-[#A8A8A8] text-xs uppercase tracking-wider font-medium mb-2">
                      Special Requests
                    </label>
                    <textarea
                      name="specialRequests"
                      value={form.specialRequests}
                      onChange={handleChange}
                      placeholder="Any dietary requirements, allergies, or special arrangements?"
                      rows={4}
                      className="w-full px-8 py-6 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-[#A8A8A8]/50 text-base focus:outline-none focus:border-[#D4AF37]/50 resize-none transition-colors"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full flex items-center justify-center gap-2 py-5 bg-gradient-to-r from-[#D4AF37] to-[#C89B3C] text-black font-bold text-base rounded-xl hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-transparent border-t-black rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <MessageCircle size={14} />
                        Confirm Reservation via WhatsApp
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function InputField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[#A8A8A8] text-xs uppercase tracking-wider font-medium mb-2">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#A8A8A8]/50 text-sm focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
        style={{ colorScheme: "dark" }}
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
  required,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[#A8A8A8] text-xs uppercase tracking-wider font-medium mb-2">
        {label}
      </label>
      <div className="relative">
        <select
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#D4AF37]/50 appearance-none transition-colors pr-8"
          style={{ colorScheme: "dark" }}
        >
          <option value="" className="bg-[#0F0F0F]">
            Select...
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt} className="bg-[#0F0F0F]">
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A8A8A8] pointer-events-none" />
      </div>
    </div>
  );
}
