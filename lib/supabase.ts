import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  is_popular: boolean;
  is_vegetarian: boolean;
  is_chef_special: boolean;
  is_available: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  customer_name: string;
  phone: string;
  items: OrderItem[];
  total_amount: number;
  status: "pending" | "preparing" | "completed";
  notes: string;
  created_at: string;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Reservation {
  id: string;
  customer_name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  special_requests: string;
  status: string;
  created_at: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  review: string;
  avatar_url: string;
  is_featured: boolean;
  created_at: string;
}
