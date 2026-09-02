import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  Package,
  ShoppingBag,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Shield,
} from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Verify admin role using SECURITY DEFINER function (bypasses RLS)
  const { data: role } = await supabase.rpc('get_user_role', { user_id: user.id });

  if (role !== 'admin') {
    redirect("/");
  }

  const fullName = user?.user_metadata?.full_name || "Admin";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">
      <div className="flex flex-col lg:flex-row gap-8">

        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="sticky top-28 space-y-6">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4">

              {/* Admin Identity */}
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-zinc-800">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-zinc-950 font-black">
                  <Shield className="h-5 w-5" />
                </div>
                <div className="overflow-hidden">
                  <h3 className="text-sm font-black text-white truncate">
                    {fullName}
                  </h3>
                  <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">
                    Admin Panel
                  </span>
                </div>
              </div>

              {/* Navigation Links */}
              <nav className="space-y-1.5">
                <span className="block px-3 pb-2 text-[10px] font-black text-zinc-600 uppercase tracking-widest">
                  Gestion
                </span>

                <Link
                  href="/admin/orders"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-white bg-zinc-800/50 border border-zinc-700/50"
                >
                  <Package className="h-4 w-4 text-cyan-400" />
                  Commandes
                </Link>

                <Link
                  href="/admin"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Produits
                </Link>

                <Link
                  href="/admin"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors"
                >
                  <Users className="h-4 w-4" />
                  Clients
                </Link>

                <Link
                  href="/admin"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors"
                >
                  <BarChart3 className="h-4 w-4" />
                  Statistiques
                </Link>
              </nav>

              {/* System */}
              <div className="mt-6 pt-6 border-t border-zinc-800">
                <span className="block px-3 pb-2 text-[10px] font-black text-zinc-600 uppercase tracking-widest">
                  Système
                </span>
                <Link
                  href="/admin"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors"
                >
                  <Settings className="h-4 w-4" />
                  Paramètres
                </Link>
              </div>

              {/* Logout */}
              <div className="mt-6 pt-6 border-t border-zinc-800">
                <form action="/auth/signout" method="post">
                  <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors">
                    <LogOut className="h-4 w-4" />
                    Se déconnecter
                  </button>
                </form>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1">
          {children}
        </main>

      </div>
    </div>
  );
}
