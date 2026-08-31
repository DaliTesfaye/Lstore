import Link from "next/link";
import { Package, User, LogOut, Settings, LayoutDashboard, Mail } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If we want to strictly protect this later, we can uncomment:
  // if (!user) redirect("/login");

  const fullName = user?.user_metadata?.full_name || "Utilisateur";
  const initial = fullName.charAt(0).toUpperCase();
  const isVerified = !!user?.email_confirmed_at;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">
      {!isVerified && user && (
        <div className="mb-8 flex items-center justify-between rounded-xl border border-amber-500/20 bg-amber-500/10 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-amber-500">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-500 uppercase tracking-wider">Vérifiez votre adresse email</h4>
              <p className="text-xs text-amber-500/80 mt-0.5">
                Veuillez cliquer sur le lien envoyé à <strong>{user.email}</strong> pour sécuriser votre compte.
              </p>
            </div>
          </div>
          <button className="rounded-lg bg-amber-500/20 px-4 py-2 text-xs font-bold text-amber-500 hover:bg-amber-500/30 transition-colors hidden sm:block">
            Renvoyer l'email
          </button>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="sticky top-28 space-y-6">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4">
              
              {/* User Identity */}
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-zinc-800">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-zinc-950 font-black">
                  {initial}
                </div>
                <div className="overflow-hidden">
                  <h3 className="text-sm font-black text-white truncate">
                    {fullName}
                  </h3>
                  <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">
                    {user?.email}
                  </span>
                </div>
              </div>

              {/* Navigation Links */}
              <nav className="space-y-1.5">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Vue d'ensemble
                </Link>
                <Link
                  href="/dashboard/orders"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors"
                >
                  <Package className="h-4 w-4" />
                  Mes Commandes
                </Link>
                <Link
                  href="/dashboard/profile"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors"
                >
                  <User className="h-4 w-4" />
                  Mon Profil
                </Link>
                <Link
                  href="/dashboard/settings"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors"
                >
                  <Settings className="h-4 w-4" />
                  Paramètres
                </Link>
              </nav>

              {/* Logout Action */}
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
