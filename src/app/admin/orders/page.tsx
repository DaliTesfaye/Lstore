import { createClient } from "@/lib/supabase/server";
import { AdminOrdersClient } from "./admin-orders-client";

export default async function AdminOrdersPage() {
  const supabase = await createClient();

  const { data: orders, error } = await supabase
    .from("orders")
    .select("*, order_items(*, products(name))")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching orders:", error);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black uppercase text-white tracking-wider">
          Gestion des Commandes
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Suivez, gérez et traitez toutes les commandes des clients.
        </p>
      </div>

      <AdminOrdersClient initialOrders={orders || []} />
    </div>
  );
}
