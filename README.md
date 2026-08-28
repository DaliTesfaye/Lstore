<div align="center">
  <h1>🎮 Lstore</h1>
  <p>
    <strong>A high-performance digital gaming goods e-commerce platform built for the Tunisian market.</strong>
  </p>
  <p>
    <a href="#tech-stack">Tech Stack</a> • 
    <a href="#project-goals">Project Goals</a> • 
    <a href="#architecture--flow">Architecture</a> • 
    <a href="#getting-started">Getting Started</a>
  </p>
</div>

---

## 📌 Project Goals

Lstore is a custom-built e-commerce application designed to streamline the sale of digital gaming assets (PSN Cards, FC Coins, Game Keys, and Subscriptions) in Tunisia (TND).

It aims to replace the chaotic and unorganized social media ordering process by providing:
- **Structured Ordering:** An automated catalog with human-readable order keys (e.g., `LS-1000`).
- **Deterministic Lifecycle:** A strict 5-stage order status tracking system (`pending` ➔ `confirmed` ➔ `processing` ➔ `completed` / `cancelled`).
- **Rapid Admin Fulfillment:** A real-time admin dashboard with one-click pre-filled WhatsApp links for immediate payment verification (D17) and asset delivery.

## 💻 Tech Stack

Lstore is built with a modern, type-safe, and highly scalable stack:

- **Framework:** [Next.js 14+](https://nextjs.org/) (App Router, Server Actions)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Database & Auth:** [Supabase](https://supabase.com/) (PostgreSQL, Row-Level Security, Realtime WebSockets)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/) (Custom dark-themed gaming design system)
- **State Management:** [TanStack Query](https://tanstack.com/query/latest) (React Query)
- **Forms & Validation:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Transactional Emails:** [Resend](https://resend.com/) & [React Email](https://react.email/)

## ⚙️ Architecture & Flow

The application is split into two primary experiences:

### 1. The Client Storefront
- Browses the digital catalog and adds items to the cart (synced to the DB for logged-in users, local storage for guests).
- Completes a custom checkout form capturing contact info and D17 payment preferences.
- Receives an automated verification email via Resend to confirm the order.

### 2. The Admin Command Center
- Listens to real-time database changes via Supabase WebSockets.
- Receives new `confirmed` orders instantly on the dashboard.
- Uses dynamic `wa.me` action buttons to open a WhatsApp conversation with the client, verify the D17 payment screenshot, and deliver the digital code.

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm, yarn, or pnpm
- A [Supabase](https://supabase.com) account and project

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/lstore.git
   cd lstore
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory and add your Supabase keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-url.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ```

4. **Initialize the Database:**
   Run the SQL schema provided in the `PROJECT_OVERVIEW.md` file within your Supabase SQL editor to create the necessary tables (`profiles`, `products`, `orders`, etc.) and establish Row-Level Security (RLS) policies.

5. **Run the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at [http://localhost:3000](http://localhost:3000).

## 📄 License

This project is proprietary and built specifically for Lstore. All rights reserved.
