"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { updateOrderStatus } from "@/app/actions/admin";
import { MessageCircle, CheckCircle, Clock, PackageCheck, XCircle } from "lucide-react";

type Order = any; // simplified for this example

export function AdminOrdersClient({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  // Real-time subscription (Optional, but requested in architecture)
  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel('public:orders')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        (payload) => {
          // Simplistic reload - in production, merge the payload intelligently
          window.location.reload();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setLoadingId(orderId);
    const result = await updateOrderStatus(orderId, newStatus);
    if (result.success) {
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    } else {
      alert("Erreur: " + result.error);
    }
    setLoadingId(null);
  };

  const generateWhatsAppLink = (order: Order) => {
    // Standardize phone number
    let phone = order.phone_number.replace(/\s+/g, '');
    if (!phone.startsWith('216')) phone = '216' + phone;

    const message = `Bonjour ${order.full_name}, je suis l'admin de Lstore.tn. Concernant votre commande ${order.order_code} d'un montant de ${order.total_amount} TND...`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending": return <span className="px-2 py-1 bg-amber-500/20 text-amber-400 text-[10px] uppercase font-bold rounded">En Attente</span>;
      case "confirmed": return <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-[10px] uppercase font-bold rounded">Confirmée</span>;
      case "processing": return <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-[10px] uppercase font-bold rounded">En Cours</span>;
      case "completed": return <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] uppercase font-bold rounded">Terminée</span>;
      case "cancelled": return <span className="px-2 py-1 bg-rose-500/20 text-rose-400 text-[10px] uppercase font-bold rounded">Annulée</span>;
      default: return <span>{status}</span>;
    }
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900/50">
      <table className="w-full text-left text-sm text-zinc-400">
        <thead className="bg-zinc-900/80 text-xs uppercase text-zinc-500">
          <tr>
            <th className="px-6 py-4 font-bold">Commande</th>
            <th className="px-6 py-4 font-bold">Client</th>
            <th className="px-6 py-4 font-bold">Total</th>
            <th className="px-6 py-4 font-bold">Statut</th>
            <th className="px-6 py-4 font-bold text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-zinc-800/20 transition-colors">
              <td className="px-6 py-4">
                <div className="font-bold text-white">{order.order_code}</div>
                <div className="text-[10px]">{new Date(order.created_at).toLocaleString()}</div>
              </td>
              <td className="px-6 py-4">
                <div className="font-bold text-zinc-300">{order.full_name}</div>
                <div className="text-[10px]">{order.phone_number}</div>
              </td>
              <td className="px-6 py-4 font-bold text-cyan-400">
                {order.total_amount} TND
              </td>
              <td className="px-6 py-4">
                {getStatusBadge(order.status)}
              </td>
              <td className="px-6 py-4 flex justify-end gap-2">
                
                {/* WhatsApp Button */}
                <a 
                  href={generateWhatsAppLink(order)} 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                  title="Contacter sur WhatsApp"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>

                {/* Status Toggles */}
                {order.status === 'confirmed' && (
                  <button 
                    onClick={() => handleStatusChange(order.id, 'processing')}
                    disabled={loadingId === order.id}
                    className="p-2 rounded-lg bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 transition-colors"
                    title="Marquer en cours"
                  >
                    <Clock className="h-4 w-4" />
                  </button>
                )}
                
                {order.status === 'processing' && (
                  <button 
                    onClick={() => handleStatusChange(order.id, 'completed')}
                    disabled={loadingId === order.id}
                    className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                    title="Marquer comme terminée"
                  >
                    <PackageCheck className="h-4 w-4" />
                  </button>
                )}

                {(order.status !== 'completed' && order.status !== 'cancelled') && (
                  <button 
                    onClick={() => handleStatusChange(order.id, 'cancelled')}
                    disabled={loadingId === order.id}
                    className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors"
                    title="Annuler"
                  >
                    <XCircle className="h-4 w-4" />
                  </button>
                )}

              </td>
            </tr>
          ))}
          {orders.length === 0 && (
            <tr>
              <td colSpan={5} className="px-6 py-8 text-center text-zinc-500">
                Aucune commande trouvée.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
