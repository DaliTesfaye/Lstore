import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/store/Header";
import { Footer } from "@/components/store/Footer";
import { CartDrawer } from "@/components/store/cart-drawer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

import { createClient } from "@/lib/supabase/server";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let isAdmin = false;
  if (user) {
    const { data: role } = await supabase.rpc('get_user_role', { user_id: user.id });
    isAdmin = role === 'admin';
  }

  return (
    <html lang="fr" className="dark">
      <body className={`${jakarta.className} bg-zinc-950 text-zinc-100 antialiased selection:bg-cyan-500 selection:text-zinc-950`}>
        <Header initialUser={user} initialIsAdmin={isAdmin} />
        {children}
        <CartDrawer />
        <Footer />
      </body>
    </html>
  );
}