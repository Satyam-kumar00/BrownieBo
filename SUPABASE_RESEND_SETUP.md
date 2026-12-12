# BrownieBox Supabase & Resend Setup Guide

BrownieBox stores customer orders in **Supabase** and sends order confirmation and shop-owner notifications via **Resend** from the Express server (`server.ts`). No secret keys are ever exposed to the browser.

## 1. Create the Supabase `orders` Table & Security Policies

1. Open your Supabase project dashboard and go to **SQL Editor**.
2. Copy and run the SQL in `supabase/schema.sql`.
   - This creates the `public.orders` table (`order_id`, `customer_name`, `customer_email`, `items`, `total_count`, `total_amount`, `payment_method`, `order_status`, `created_at`).
   - It enables Row-Level Security (`ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY`) and revokes direct `anon` and `authenticated` access so customers cannot query other orders or admin data.

## 2. Configure Server Environment Variables

Add the following secrets in your hosting / AI Studio **Secrets** panel (or `.env` locally — never commit `.env` to git):

- `SUPABASE_URL` — Your Supabase Project URL (`https://<project-ref>.supabase.co`)
- `SUPABASE_SERVICE_ROLE_KEY` — Your Supabase **service_role** key (server-side only; never use `VITE_` prefix)
- `RESEND_API_KEY` — Your Resend API key (`re_...`)
- `RESEND_FROM_EMAIL` — Optional verified sender address (e.g. `BrownieBox <orders@yourdomain.com>`; defaults to `BrownieBox <onboarding@resend.dev>` for Resend sandbox testing)
- `SHOP_OWNER_EMAIL` — The email address that receives new order notifications

## 3. Restart the Server

After setting the secrets, restart the dev server (`npm run dev` / AI Studio server restart). `POST /api/orders` will automatically validate customer inputs, compute canonical prices on the server, generate a unique Order ID, persist the order to Supabase, and dispatch both emails through Resend.
