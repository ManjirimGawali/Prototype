"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ShoppingBag,
  Calendar,
  UtensilsCrossed,
  TrendingUp,
  Plus,
  Edit2,
  Trash2,
  ChevronDown,
  X,
  LogOut,
  LayoutDashboard,
  Clock,
  CheckCircle,
} from "lucide-react";
import { supabase } from "../../lib/supabase";
import type { MenuItem, Order, Reservation } from "../../lib/supabase";
import { formatPrice } from "../../lib/utils";

type AdminView = "dashboard" | "menu" | "orders" | "reservations";

interface DashboardStats {
  totalOrders: number;
  todayOrders: number;
  totalReservations: number;
  revenue: number;
}

export default function AdminPage() {
  const [view, setView] = useState<AdminView>("dashboard");
  const [stats, setStats] = useState<DashboardStats>({ totalOrders: 0, todayOrders: 0, totalReservations: 0, revenue: 0 });
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [menuRes, ordersRes, reservationsRes] = await Promise.all([
      supabase.from("menu_items").select("*").order("created_at", { ascending: false }),
      supabase.from("orders").select("*").order("created_at", { ascending: false }),
      supabase.from("reservations").select("*").order("created_at", { ascending: false }),
    ]);

    if (menuRes.data) setMenuItems(menuRes.data as MenuItem[]);
    if (ordersRes.data) {
      const orderData = ordersRes.data as Order[];
      setOrders(orderData);
      const today = new Date().toDateString();
      const todayOrders = orderData.filter(
        (o) => new Date(o.created_at).toDateString() === today
      );
      const revenue = orderData.reduce((sum, o) => sum + Number(o.total_amount), 0);
      setStats({
        totalOrders: orderData.length,
        todayOrders: todayOrders.length,
        totalReservations: reservationsRes.data?.length ?? 0,
        revenue,
      });
    }
    if (reservationsRes.data) setReservations(reservationsRes.data as Reservation[]);
    setLoading(false);
  };

  const updateOrderStatus = async (id: string, status: Order["status"]) => {
    await supabase.from("orders").update({ status }).eq("id", id);
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const deleteMenuItem = async (id: string) => {
    if (!confirm("Delete this item?")) return;
    await supabase.from("menu_items").delete().eq("id", id);
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  const STAT_CARDS = [
    { icon: ShoppingBag, label: "Total Orders", value: stats.totalOrders, color: "from-blue-500/20 to-blue-600/10", border: "border-blue-500/20" },
    { icon: Clock, label: "Today's Orders", value: stats.todayOrders, color: "from-orange-500/20 to-orange-600/10", border: "border-orange-500/20" },
    { icon: Calendar, label: "Reservations", value: stats.totalReservations, color: "from-[#D4AF37]/20 to-[#C89B3C]/10", border: "border-[#D4AF37]/20" },
    { icon: TrendingUp, label: "Revenue", value: formatPrice(stats.revenue), color: "from-green-500/20 to-green-600/10", border: "border-green-500/20" },
  ];

  const NAV_ITEMS = [
    { id: "dashboard" as AdminView, label: "Dashboard", icon: LayoutDashboard },
    { id: "menu" as AdminView, label: "Menu", icon: UtensilsCrossed },
    { id: "orders" as AdminView, label: "Orders", icon: ShoppingBag },
    { id: "reservations" as AdminView, label: "Reservations", icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0B] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0F0F0F] border-r border-white/[0.06] flex flex-col fixed top-0 bottom-0 left-0">
        <div className="p-6 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border-2 border-[#D4AF37] flex items-center justify-center bg-[#D4AF37]/10">
              <span className="text-[#D4AF37] font-playfair font-bold">S</span>
            </div>
            <div>
              <p className="text-white font-playfair font-bold">Saffron</p>
              <p className="text-[#D4AF37] text-[10px] tracking-widest uppercase">Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                view === id
                  ? "bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/20"
                  : "text-[#A8A8A8] hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/[0.06]">
          <a
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#A8A8A8] hover:text-white hover:bg-white/5 text-sm transition-all"
          >
            <LogOut size={16} />
            Back to Website
          </a>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 ml-64 p-8">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            {/* Dashboard */}
            {view === "dashboard" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="mb-8">
                  <h1 className="font-playfair text-3xl font-bold text-white mb-1">Dashboard</h1>
                  <p className="text-[#A8A8A8] text-sm">Overview of your restaurant performance</p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {STAT_CARDS.map(({ icon: Icon, label, value, color, border }) => (
                    <div key={label} className={`bg-gradient-to-br ${color} border ${border} rounded-[40px] p-10 lg:p-12`}>
                      <Icon size={28} className="text-[#D4AF37] mb-8" />
                      <p className="text-4xl font-bold text-white mb-3">{value}</p>
                      <p className="text-[#A8A8A8] text-xs">{label}</p>
                    </div>
                  ))}
                </div>

                {/* Recent Orders */}
                <div className="bg-[#151515] border border-white/[0.06] rounded-[40px] p-12 lg:p-16">
                  <h2 className="text-white font-semibold mb-4">Recent Orders</h2>
                  {orders.slice(0, 5).map((order) => (
                    <div key={order.id} className="flex items-center justify-between py-3 border-b border-white/[0.04] last:border-0">
                      <div>
                        <p className="text-white text-sm font-medium">{order.customer_name}</p>
                        <p className="text-[#A8A8A8] text-xs">{order.phone}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[#D4AF37] text-sm font-bold">{formatPrice(Number(order.total_amount))}</p>
                        <StatusBadge status={order.status} />
                      </div>
                    </div>
                  ))}
                  {orders.length === 0 && <p className="text-[#A8A8A8] text-sm">No orders yet.</p>}
                </div>
              </motion.div>
            )}

            {/* Menu Management */}
            {view === "menu" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h1 className="font-playfair text-3xl font-bold text-white mb-1">Menu Management</h1>
                    <p className="text-[#A8A8A8] text-sm">{menuItems.length} items</p>
                  </div>
                  <button
                    onClick={() => setShowAddMenu(true)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C89B3C] text-black font-semibold text-sm rounded-full"
                  >
                    <Plus size={15} />
                    Add Dish
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {menuItems.map((item) => (
                    <div key={item.id} className="bg-[#151515] border border-white/[0.06] rounded-2xl overflow-hidden">
                      <div className="relative h-36">
                        <Image src={item.image_url} alt={item.name} fill className="object-cover" sizes="300px" />
                      </div>
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <p className="text-white font-semibold text-sm">{item.name}</p>
                          <span className="text-[#D4AF37] font-bold text-sm">{formatPrice(Number(item.price))}</span>
                        </div>
                        <p className="text-[#A8A8A8] text-xs mb-5 line-clamp-1">{item.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="px-2 py-0.5 bg-white/5 rounded-full text-[#A8A8A8] text-xs capitalize">{item.category}</span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setEditItem(item)}
                              className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-[#A8A8A8] hover:text-[#D4AF37] transition-colors"
                            >
                              <Edit2 size={13} />
                            </button>
                            <button
                              onClick={() => deleteMenuItem(item.id)}
                              className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-[#A8A8A8] hover:text-red-400 transition-colors"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Orders */}
            {view === "orders" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="mb-8">
                  <h1 className="font-playfair text-3xl font-bold text-white mb-1">Orders</h1>
                  <p className="text-[#A8A8A8] text-sm">{orders.length} total orders</p>
                </div>
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div key={order.id} className="bg-[#151515] border border-white/[0.06] rounded-2xl p-8">
                      <div className="flex items-start justify-between mb-5">
                        <div>
                          <p className="text-white font-semibold">{order.customer_name}</p>
                          <p className="text-[#A8A8A8] text-xs">{order.phone} · {new Date(order.created_at).toLocaleDateString("en-IN")}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[#D4AF37] font-bold">{formatPrice(Number(order.total_amount))}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-[#A8A8A8] text-xs">{(order.items as {name: string; quantity: number}[]).map(i => `${i.quantity}x ${i.name}`).join(", ")}</p>
                        <div className="relative">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value as Order["status"])}
                            className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white text-xs focus:outline-none appearance-none pr-6"
                            style={{ colorScheme: "dark" }}
                          >
                            <option value="pending" className="bg-[#151515]">Pending</option>
                            <option value="preparing" className="bg-[#151515]">Preparing</option>
                            <option value="completed" className="bg-[#151515]">Completed</option>
                          </select>
                          <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#A8A8A8] pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  ))}
                  {orders.length === 0 && <p className="text-[#A8A8A8] text-center py-10">No orders yet.</p>}
                </div>
              </motion.div>
            )}

            {/* Reservations */}
            {view === "reservations" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="mb-8">
                  <h1 className="font-playfair text-3xl font-bold text-white mb-1">Reservations</h1>
                  <p className="text-[#A8A8A8] text-sm">{reservations.length} total reservations</p>
                </div>
                <div className="space-y-3">
                  {reservations.map((res) => (
                    <div key={res.id} className="bg-[#151515] border border-white/[0.06] rounded-2xl p-8">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-white font-semibold mb-1">{res.customer_name}</p>
                          <div className="flex flex-wrap gap-3 text-xs text-[#A8A8A8]">
                            <span>{res.phone}</span>
                            <span>·</span>
                            <span>{res.date} at {res.time}</span>
                            <span>·</span>
                            <span>{res.guests} guests</span>
                            {res.occasion && <><span>·</span><span className="text-[#D4AF37]">{res.occasion}</span></>}
                          </div>
                          {res.special_requests && (
                            <p className="text-[#A8A8A8] text-xs mt-2 italic">&ldquo;{res.special_requests}&rdquo;</p>
                          )}
                        </div>
                        <p className="text-[#A8A8A8] text-xs">{new Date(res.created_at).toLocaleDateString("en-IN")}</p>
                      </div>
                    </div>
                  ))}
                  {reservations.length === 0 && <p className="text-[#A8A8A8] text-center py-10">No reservations yet.</p>}
                </div>
              </motion.div>
            )}
          </>
        )}
      </main>

      {/* Add/Edit Menu Modal */}
      {(showAddMenu || editItem) && (
        <MenuFormModal
          item={editItem}
          onClose={() => { setShowAddMenu(false); setEditItem(null); }}
          onSave={loadData}
        />
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending: "bg-orange-500/20 text-orange-400",
    preparing: "bg-blue-500/20 text-blue-400",
    completed: "bg-green-500/20 text-green-400",
  };
  return (
    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${styles[status] || styles.pending}`}>
      {status}
    </span>
  );
}

function MenuFormModal({
  item,
  onClose,
  onSave,
}: {
  item: MenuItem | null;
  onClose: () => void;
  onSave: () => void;
}) {
  const [form, setForm] = useState({
    name: item?.name ?? "",
    description: item?.description ?? "",
    price: item?.price?.toString() ?? "",
    category: item?.category ?? "main",
    image_url: item?.image_url ?? "",
    is_popular: item?.is_popular ?? false,
    is_vegetarian: item?.is_vegetarian ?? false,
    is_chef_special: item?.is_chef_special ?? false,
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const data = { ...form, price: parseFloat(form.price) };
    if (item) {
      await supabase.from("menu_items").update(data).eq("id", item.id);
    } else {
      await supabase.from("menu_items").insert(data);
    }
    setSaving(false);
    onSave();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#151515] border border-[#D4AF37]/20 rounded-[40px] p-12 w-full max-w-lg max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-playfair text-2xl font-bold text-white">
            {item ? "Edit Dish" : "Add New Dish"}
          </h2>
          <button onClick={onClose}><X size={18} className="text-[#A8A8A8]" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {[
            { label: "Dish Name", name: "name", placeholder: "e.g. Butter Chicken" },
            { label: "Image URL", name: "image_url", placeholder: "https://..." },
            { label: "Price (₹)", name: "price", placeholder: "680", type: "number" },
          ].map(({ label, name, placeholder, type = "text" }) => (
            <div key={name}>
              <label className="block text-[#A8A8A8] text-xs uppercase tracking-wider mb-1.5">{label}</label>
              <input
                type={type}
                value={form[name as keyof typeof form] as string}
                onChange={(e) => setForm((p) => ({ ...p, [name]: e.target.value }))}
                placeholder={placeholder}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#A8A8A8]/60 text-sm focus:outline-none focus:border-[#D4AF37]/50"
              />
            </div>
          ))}

          <div>
            <label className="block text-[#A8A8A8] text-xs uppercase tracking-wider mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              rows={3}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#A8A8A8]/60 text-sm focus:outline-none focus:border-[#D4AF37]/50 resize-none"
            />
          </div>

          <div>
            <label className="block text-[#A8A8A8] text-xs uppercase tracking-wider mb-1.5">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none"
              style={{ colorScheme: "dark" }}
            >
              {["starters", "main", "biryani", "tandoori", "desserts", "beverages"].map((c) => (
                <option key={c} value={c} className="bg-[#151515] capitalize">{c}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-4">
            {[
              { name: "is_vegetarian", label: "Vegetarian" },
              { name: "is_popular", label: "Popular" },
              { name: "is_chef_special", label: "Chef Special" },
            ].map(({ name, label }) => (
              <label key={name} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form[name as keyof typeof form] as boolean}
                  onChange={(e) => setForm((p) => ({ ...p, [name]: e.target.checked }))}
                  className="accent-[#D4AF37]"
                />
                <span className="text-[#A8A8A8] text-xs">{label}</span>
              </label>
            ))}
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#C89B3C] text-black font-bold rounded-full disabled:opacity-60"
          >
            {saving ? "Saving..." : item ? "Update Dish" : "Add Dish"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
