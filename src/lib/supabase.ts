import { createClient } from "@supabase/supabase-js";

// These environment variables should be set in .env.local
// NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
// NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Supabase Database Schema (SQL)
 *
 * Run the following SQL in your Supabase SQL editor to set up the schema:
 *
 * -- Users table (extends Supabase auth.users)
 * CREATE TABLE public.users (
 *   id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
 *   email TEXT NOT NULL,
 *   name TEXT,
 *   role TEXT NOT NULL CHECK (role IN ('customer', 'agent')),
 *   created_at TIMESTAMPTZ DEFAULT NOW()
 * );
 *
 * -- Stores table
 * CREATE TABLE public.stores (
 *   id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
 *   user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
 *   store_name TEXT NOT NULL,
 *   shopify_url TEXT NOT NULL,
 *   connected BOOLEAN DEFAULT FALSE,
 *   connected_at TIMESTAMPTZ,
 *   created_at TIMESTAMPTZ DEFAULT NOW()
 * );
 *
 * -- Orders table
 * CREATE TABLE public.orders (
 *   id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
 *   store_id UUID REFERENCES public.stores(id) ON DELETE CASCADE NOT NULL,
 *   store_name TEXT NOT NULL,
 *   order_number TEXT NOT NULL,
 *   date TIMESTAMPTZ NOT NULL,
 *   customer_name TEXT NOT NULL,
 *   total NUMERIC(10, 2) NOT NULL,
 *   payment_status TEXT NOT NULL CHECK (payment_status IN ('paid', 'pending', 'refunded')),
 *   fulfillment_status TEXT NOT NULL CHECK (fulfillment_status IN ('unfulfilled', 'shipped', 'delivered')),
 *   items INTEGER NOT NULL DEFAULT 1,
 *   tracking_number TEXT,
 *   shipped_at TIMESTAMPTZ,
 *   created_at TIMESTAMPTZ DEFAULT NOW()
 * );
 *
 * -- Row Level Security (RLS)
 * ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
 * ALTER TABLE public.stores ENABLE ROW LEVEL SECURITY;
 * ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
 *
 * -- Customers can only see their own stores and orders
 * CREATE POLICY "customers_own_stores" ON public.stores
 *   FOR ALL USING (user_id = auth.uid());
 *
 * CREATE POLICY "customers_own_orders" ON public.orders
 *   FOR SELECT USING (
 *     store_id IN (SELECT id FROM public.stores WHERE user_id = auth.uid())
 *   );
 *
 * -- Agents can see ALL orders (read) and update fulfillment status
 * CREATE POLICY "agents_read_all_orders" ON public.orders
 *   FOR SELECT USING (
 *     EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'agent')
 *   );
 *
 * CREATE POLICY "agents_update_orders" ON public.orders
 *   FOR UPDATE USING (
 *     EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'agent')
 *   );
 */
