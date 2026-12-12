-- BrownieBox Orders Table & Row-Level Security Policies
-- Run this SQL inside your Supabase Project -> SQL Editor.

CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL CHECK (char_length(trim(customer_name)) BETWEEN 2 AND 100),
  customer_email TEXT NOT NULL CHECK (char_length(trim(customer_email)) BETWEEN 5 AND 254),
  items JSONB NOT NULL,
  total_count INTEGER NOT NULL CHECK (total_count > 0),
  total_amount INTEGER NOT NULL CHECK (total_amount > 0),
  payment_method TEXT NOT NULL DEFAULT 'Pay at Stall (Cash / UPI)',
  order_status TEXT NOT NULL DEFAULT 'confirmed' CHECK (order_status IN ('confirmed', 'preparing', 'ready', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Fast lookup by server-generated Order ID and chronological admin sorting
CREATE INDEX IF NOT EXISTS idx_orders_order_id ON public.orders (order_id);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders (created_at DESC);

-- Enable Row-Level Security (RLS)
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Security Policy: Deny direct public/anonymous client access.
-- All order submissions run exclusively through our Express server using the
-- server-only SUPABASE_SERVICE_ROLE_KEY, preventing customers from reading
-- other customers' orders or modifying order statuses/totals.
REVOKE ALL ON TABLE public.orders FROM anon, authenticated;
GRANT ALL ON TABLE public.orders TO service_role;
