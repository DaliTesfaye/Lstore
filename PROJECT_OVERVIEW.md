# 🚀 Lstore — Core Architecture & Execution Plan

**Project Name:** Lstore  
**Domain:** Digital Gaming Goods E-Commerce (PSN Cards, FC Coins, Game Keys, Subscriptions)  
**Target Market:** Tunisia (TND Currency)  
**Fulfillment Flow:** D17 payment proof verification & digital asset delivery via WhatsApp / Messenger.

---

## 1. Executive Summary & Goals

### 1.1 Project Overview
Lstore is a custom, high-performance web application built from scratch to streamline digital goods sales in Tunisia. It connects gamers with an automated catalog, structured ordering, and email verification while equipping the store admin with a real-time command dashboard for instant WhatsApp fulfillment.

### 1.2 Core Objectives
* **Eliminate Order Chaos:** Automatic human-readable order keys (`LS-1000+`) replace unorganized Facebook/Instagram chat messages.
* **Deterministic 5-Stage Lifecycle:** Strict order statuses (`pending` ➔ `confirmed` ➔ `processing` ➔ `completed` / `cancelled`) with automated email triggers via Resend.
* **Rapid Admin Fulfilling:** One-click pre-filled WhatsApp link generation (`wa.me`) for immediate payment receipt collection and key delivery.
* **Custom UI/UX Built from Scratch:** Purpose-built, dark-mode gaming aesthetic engineered with Tailwind CSS and shadcn/ui primitives.

---

## 2. Technology Stack

| Layer | Technology | Purpose & Role |
| :--- | :--- | :--- |
| **Framework** | **Next.js 14+ (App Router)** | React Server Components, Server Actions, optimized SEO, and fast routing. |
| **Language** | **TypeScript** | Strict type definitions for database entities, server actions, and forms. |
| **Styling & UI** | **Tailwind CSS + shadcn/ui** | Custom dark-themed gaming design system (`zinc-950` with neon accents). |
| **Database & Auth** | **Supabase (PostgreSQL)** | Managed database, native email auth, Row-Level Security (RLS), and WebSockets. |
| **State Management** | **TanStack Query (React Query)** | Client-side server-state caching, optimistic UI updates, and polling. |
| **Form Handling** | **React Hook Form + Zod** | Strongly-typed validation schemas for checkout and profile management. |
| **Transactional Email** | **Resend + React Email** | Automated order confirmation links and order status change alerts. |
| **Monitoring** | **Sentry** | Live exception logging and runtime performance metrics. |
| **Deployment** | **Vercel / Netlify** | Automated CI/CD pipeline integrated with GitHub. |

---

## 3. Database Schema (PostgreSQL / Supabase)

Run the following script in the Supabase SQL Editor to initialize sequences, tables, and constraints.

```sql
-- Sequence for human-readable order numbers (LS-1000, LS-1001, etc.)
CREATE SEQUENCE IF NOT EXISTS order_number_seq START WITH 1000;

-- 1. PROFILES (Extends auth.users)
CREATE TABLE public.profiles (
  id uuid NOT NULL,
  full_name text,
  phone_number text,
  role text DEFAULT 'client'::text CHECK (role = ANY (ARRAY['client'::text, 'admin'::text])),
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT profiles_pkey PRIMARY KEY (id),
  CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE
);

-- 2. PRODUCTS (Digital Inventory Catalog)
CREATE TABLE public.products (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  name text NOT NULL,
  category text NOT NULL, -- 'psn_cards', 'fc_coins', 'pre_orders', 'games', 'subscriptions'
  price numeric NOT NULL CHECK (price >= 0),
  tag text, -- e.g. 'HOT', 'BEST SELLER', 'PROMO'
  image_url text,
  description text,
  is_available boolean DEFAULT true NOT NULL,
  specs text[],
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT products_pkey PRIMARY KEY (id)
);

-- 3. CART ITEMS (Authenticated User Persistence)
CREATE TABLE public.cart_items (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  product_id bigint NOT NULL,
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT cart_items_pkey PRIMARY KEY (id),
  CONSTRAINT cart_items_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE,
  CONSTRAINT cart_items_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE CASCADE
);

-- 4. ORDERS (Supports Guest & Authenticated Users)
CREATE TABLE public.orders (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  order_code text NOT NULL DEFAULT ('LS-' || nextval('order_number_seq')::text),
  user_id uuid, -- NULL for guest checkouts
  total_amount numeric NOT NULL CHECK (total_amount >= 0),
  status text NOT NULL DEFAULT 'pending'::text CHECK (status = ANY (ARRAY['pending'::text, 'confirmed'::text, 'processing'::text, 'completed'::text, 'cancelled'::text])),
  payment_method text DEFAULT 'd17'::text,
  contact_platform text DEFAULT 'whatsapp'::text CHECK (contact_platform = ANY (ARRAY['whatsapp'::text, 'messenger'::text])),
  full_name text NOT NULL,
  email text NOT NULL,
  phone_number text NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now()),
  CONSTRAINT orders_pkey PRIMARY KEY (id),
  CONSTRAINT orders_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE SET NULL
);

-- 5. ORDER ITEMS (Snapshot of price at purchase time)
CREATE TABLE public.order_items (
  id uuid NOT NULL DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL,
  product_id bigint NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  price_at_purchase numeric NOT NULL CHECK (price_at_purchase >= 0),
  CONSTRAINT order_items_pkey PRIMARY KEY (id),
  CONSTRAINT order_items_order_id_fkey FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE CASCADE,
  CONSTRAINT order_items_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id)
);
```

---

## 4. User Journeys & Order Lifecycle

### 4.1 Client Journey
```text
[ 1. Browse Catalog ] ──► [ 2. Add to Cart ] ──► [ 3. Submit Checkout ] ──► [ 4. Status: "pending" ]
                                                                                   │
                                                                                   ▼
[ 6. Status: "confirmed" ] ◄─── [ 5. Client Clicks Email Confirmation Link ]
```

### 4.2 Admin Fulfillment Journey
```text
[ 1. Realtime Alert ("confirmed") ] ──► [ 2. Click "Contact WhatsApp" & Set Status: "processing" ]
                                                                      │
                                                                      ▼
[ 4. Deliver Asset & Set Status: "completed" ] ◄─── [ 3. Verify D17 Proof on WhatsApp ]
```

### 4.3 Order Status Matrix

| Status Key | Label | Operational Definition |
| :--- | :--- | :--- |
| `pending` | **En Attente** | Order created. Resend confirmation email automatically sent to customer. |
| `confirmed` | **Confirmée** | Customer clicked confirmation link in email. Order enters active admin queue. |
| `processing` | **En Cours** | Admin contacts client on WhatsApp with D17 details and prepares key/coins. |
| `completed` | **Terminée** | Admin verifies D17 receipt screenshot on WhatsApp, delivers code, and closes order. |
| `cancelled` | **Annulée** | Order cancelled due to non-payment, unconfirmed email dropout, or stock issue. |

---

## 5. App Architecture & Routing

```text
app/
├── (auth)/
│   ├── login/page.tsx           # Custom Client Login
│   └── register/page.tsx        # Custom Client Registration
├── (store)/
│   ├── page.tsx                 # Public Catalog & Category Grid
│   └── checkout/page.tsx        # Checkout Form (D17 / Contact info)
├── dashboard/                   # Client Protected Portal
│   ├── layout.tsx               # Client Sidebar Container
│   ├── orders/page.tsx          # Mes Commandes (Visual Stepper & Trackers)
│   └── profile/page.tsx         # Mon Profil (Name, Phone, Email)
└── admin/                       # Admin Protected Panel (role = 'admin')
    ├── layout.tsx               # Admin Navigation Sidebar
    └── orders/page.tsx          # Live Order Queue & WhatsApp Action Hub
```

---

## 6. Crucial System Design Patterns

1. **Atomic Transactions (ACID):** Concurrent checkouts use Supabase RPC database functions to avoid negative inventory race conditions.
2. **Asynchronous Background Processing:** Resend email dispatches are detached from the checkout API call via server background tasks/webhooks so checkout completes in under 200ms.
3. **Real-Time WebSockets (Pub/Sub):** Admin UI subscribes to `postgres_changes` on the `orders` table to dynamically pop new confirmed orders onto the dashboard without reloading.
4. **Idempotency Safeguards:** Unique checkout submission tokens prevent accidental duplicate orders from double-clicking the checkout button.
5. **Optimistic State Updates:** Admin status changes (`processing`, `completed`) render immediately on the UI while syncing asynchronously with Supabase.

---

## 7. Step-by-Step Implementation Roadmap

* **Phase 1: Project Setup & Database Foundations** *(Current)*
  - Initialize clean Next.js 14+ App Router project from scratch with TypeScript & Tailwind CSS.
  - Install and configure `shadcn/ui` components (Button, Dialog, Card, Input, Table, Badge).
  - Setup Supabase instance and run SQL schema migrations & RLS security policies.

* **Phase 2: Storefront & Direct Checkout Engine**
  - Build responsive public catalog layout, category filters, and product cards.
  - Create cart state provider (persisted locally for guests, synced in DB for authenticated users).
  - Build custom checkout modal capturing `full_name`, `email`, `phone_number`, and `contact_platform`.
  - Integrate Resend API for transactional email verification links.

* **Phase 3: Client Dashboard (`/dashboard`)**
  - Build clean client sidebar navigation.
  - Design order list view (`/dashboard/orders`) featuring real-time visual status steppers.
  - Build account profile page (`/dashboard/profile`) for managing default contact info.

* **Phase 4: Admin Control Center (`/admin/orders`)**
  - Construct admin sidebar container with protected route middleware (`role = 'admin'`).
  - Build real-time order management table with status filter tabs.
  - Implement dynamic `wa.me` WhatsApp message builder button.
  - Add quick action toggles for instant status transitions (`confirmed` ➔ `processing` ➔ `completed`).

* **Phase 5: Security Audit, Testing & Deployment**
  - Configure Supabase Row-Level Security (RLS) policies.
  - Integrate Sentry for server & client exception logging.
  - Deploy production build to Vercel/Netlify with custom domain mapping.