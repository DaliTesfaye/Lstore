import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { CheckCircle2, XCircle, ArrowRight, MessageCircle } from "lucide-react";

export default async function VerifyOrderPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const resolvedParams = await searchParams;
  const code = resolvedParams?.code;
  let success = false;
  let message = "";

  if (!code) {
    message = `Lien de vérification invalide ou manquant. Params reçus : ${JSON.stringify(resolvedParams)}`;
  } else {
    const supabase = await createClient();

    // 1. Find the pending order
    const { data: order, error: fetchError } = await supabase
      .from("orders")
      .select("*")
      .eq("order_code", code)
      .single();

    if (fetchError || !order) {
      message = "Commande introuvable. Veuillez vérifier votre lien.";
    } else if (order.status !== "pending") {
      // Already confirmed or cancelled
      success = true;
      message = "Cette commande a déjà été confirmée.";
    } else {
      // 2. Update status to confirmed
      const { error: updateError } = await supabase
        .from("orders")
        .update({ status: "confirmed" })
        .eq("order_code", code);

      if (updateError) {
        message = "Erreur lors de la confirmation. Veuillez contacter le support.";
      } else {
        success = true;
        message = "Votre commande a été confirmée avec succès !";
      }
    }
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-24 md:px-8">
      <div className="flex flex-col items-center justify-center text-center space-y-6">
        <div
          className={`flex h-20 w-20 items-center justify-center rounded-2xl border ${
            success
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
              : "bg-rose-500/10 border-rose-500/20 text-rose-400"
          }`}
        >
          {success ? (
            <CheckCircle2 className="h-10 w-10" />
          ) : (
            <XCircle className="h-10 w-10" />
          )}
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-black uppercase text-white tracking-wider">
            {success ? "Commande Confirmée" : "Erreur de vérification"}
          </h1>
          <p className="text-sm text-zinc-400 max-w-sm">
            {message}
          </p>
        </div>

        {success && (
          <div className="w-full space-y-3 pt-4">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 text-left space-y-4">
              <h3 className="text-xs font-black text-white uppercase border-b border-zinc-800 pb-2">
                Étape suivante : Paiement
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Votre commande <strong>{code}</strong> est maintenant dans notre file d'attente.
                Nous allons vous contacter sur WhatsApp ou Messenger dans les prochaines minutes
                pour vous transmettre les détails de paiement (D17 / Sobflous).
              </p>

              <a
                href="https://wa.me/21600000000" // Replace with real admin number
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-xs font-black text-emerald-400 uppercase tracking-wider hover:bg-emerald-500/20 transition-all border border-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                Nous contacter sur WhatsApp
              </a>
            </div>
          </div>
        )}

        <div className="pt-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-cyan-400 transition-colors"
          >
            Retour à la boutique
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
