import { createClient } from "@/lib/supabase/server";
import { Package, Search, ExternalLink, MessageCircle } from "lucide-react";
import Link from "next/link";

// Helper function to format order status with colors and labels
const getStatusConfig = (status: string) => {
  switch (status) {
    case "pending":
      return { label: "En attente", color: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/20" };
    case "confirmed":
      return { label: "Confirmée", color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" };
    case "processing":
      return { label: "En cours", color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" };
    case "completed":
      return { label: "Terminée", color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" };
    case "cancelled":
      return { label: "Annulée", color: "text-rose-400", bg: "bg-rose-400/10", border: "border-rose-400/20" };
    default:
      return { label: status, color: "text-zinc-400", bg: "bg-zinc-800", border: "border-zinc-700" };
  }
};

export default async function DashboardOrdersPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If no user is logged in, we'll simulate an empty state or redirect later.
  // For now, let's fetch orders associated with their email if they logged in,
  // or show an empty state.
  let orders: any[] = [];
  
  if (user?.email) {
    const { data } = await supabase
      .from("orders")
      .select("*, order_items(*, products(name, image_url))")
      .eq("email", user.email)
      .order("created_at", { ascending: false });
      
    orders = data || [];
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black uppercase text-white tracking-wider">
            Mes Commandes
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Suivez l'état de vos achats et vos livraisons.
          </p>
        </div>
        
        {/* Search / Filter (Visual only for now) */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Rechercher une commande..." 
            className="h-10 w-full sm:w-64 rounded-xl border border-zinc-800 bg-zinc-900/50 pl-9 pr-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 focus:outline-none transition-all"
          />
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900/50 py-24 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-800/50 text-zinc-500 mb-4">
            <Package className="h-8 w-8" />
          </div>
          <h3 className="text-sm font-black text-white uppercase tracking-wider mb-2">
            Aucune commande trouvée
          </h3>
          <p className="text-xs text-zinc-400 max-w-sm mb-6">
            Vous n'avez pas encore passé de commande ou vous n'êtes pas connecté avec la bonne adresse email.
          </p>
          <Link href="/">
            <button className="rounded-xl bg-cyan-400 px-6 py-2.5 text-xs font-black text-zinc-950 uppercase tracking-wider hover:bg-cyan-300 transition-colors">
              Explorer la boutique
            </button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const statusConfig = getStatusConfig(order.status);
            
            return (
              <div key={order.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/50 overflow-hidden transition-colors hover:border-zinc-700">
                
                {/* Order Header */}
                <div className="border-b border-zinc-800 bg-zinc-900/80 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-0.5">
                        Code Commande
                      </span>
                      <span className="text-sm font-black text-white">
                        {order.order_code}
                      </span>
                    </div>
                    <div className="hidden sm:block h-8 w-px bg-zinc-800" />
                    <div>
                      <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-0.5">
                        Date
                      </span>
                      <span className="text-sm font-bold text-zinc-300">
                        {new Date(order.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <div>
                      <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-0.5 sm:text-right">
                        Total
                      </span>
                      <span className="text-sm font-black text-white">
                        {order.total_amount} <span className="text-[10px] text-cyan-400">TND</span>
                      </span>
                    </div>
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${statusConfig.bg} ${statusConfig.border} ${statusConfig.color}`}>
                      <span className="relative flex h-2 w-2">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${order.status === 'processing' || order.status === 'pending' ? 'block' : 'hidden'} bg-current`}></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-current"></span>
                      </span>
                      <span className="text-[10px] font-black uppercase tracking-wider">
                        {statusConfig.label}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Order Items & Actions */}
                <div className="p-4 sm:p-5 flex flex-col md:flex-row gap-6 justify-between">
                  <div className="space-y-3 flex-1">
                    {order.order_items?.map((item: any) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-lg bg-zinc-950 border border-zinc-800 overflow-hidden shrink-0">
                          <img 
                            src={item.products?.image_url || "/placeholder-game.jpg"} 
                            alt={item.products?.name}
                            className="h-full w-full object-cover opacity-80"
                          />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white line-clamp-1">
                            {item.products?.name}
                          </h4>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[10px] font-medium text-zinc-500">
                              Qté: {item.quantity}
                            </span>
                            <span className="text-[10px] font-medium text-zinc-500 border-l border-zinc-800 pl-2">
                              {item.price_at_purchase} TND/u
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Actions based on status */}
                  <div className="flex flex-col justify-center gap-2 border-t border-zinc-800 pt-4 md:border-t-0 md:pt-0 md:border-l md:pl-6 shrink-0">
                    {order.status === 'pending' && (
                      <Link href={`/checkout/verify?code=${order.order_code}`}>
                        <button className="w-full flex items-center justify-center gap-2 rounded-xl bg-cyan-400/10 border border-cyan-400/20 px-4 py-2 text-xs font-bold text-cyan-400 hover:bg-cyan-400/20 transition-colors">
                          <ExternalLink className="h-3.5 w-3.5" />
                          Lien de vérification
                        </button>
                      </Link>
                    )}
                    {(order.status === 'confirmed' || order.status === 'processing') && (
                      <a href="https://wa.me/21600000000" target="_blank" rel="noreferrer" className="w-full">
                        <button className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 text-xs font-bold text-emerald-400 hover:bg-emerald-500/20 transition-colors">
                          <MessageCircle className="h-3.5 w-3.5" />
                          Contacter le support
                        </button>
                      </a>
                    )}
                    <button className="w-full text-[10px] font-bold text-zinc-500 hover:text-white uppercase tracking-wider transition-colors py-2">
                      Voir les détails
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
