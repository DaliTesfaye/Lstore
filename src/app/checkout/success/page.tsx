import Link from "next/link";
import { CheckCircle2, ArrowLeft, Mail, Clock } from "lucide-react";

export default function CheckoutSuccessPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 md:px-8">
      <div className="flex flex-col items-center justify-center text-center space-y-6">
        {/* Success Icon */}
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
          <CheckCircle2 className="h-10 w-10 text-emerald-400" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-black uppercase text-white tracking-wider">
            Commande envoyée !
          </h1>
          <p className="text-sm text-zinc-400 max-w-sm">
            Votre commande a été soumise avec succès. Vérifiez votre boîte mail
            pour confirmer votre commande.
          </p>
        </div>

        {/* Info Cards */}
        <div className="w-full space-y-3 pt-4">
          <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <Mail className="h-5 w-5 text-cyan-400 shrink-0" />
            <div className="text-left">
              <h3 className="text-xs font-black text-white uppercase">
                Vérifiez votre email
              </h3>
              <p className="text-[11px] text-zinc-400">
                Un email de confirmation vous a été envoyé. Cliquez sur le lien
                pour valider votre commande.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <Clock className="h-5 w-5 text-amber-400 shrink-0" />
            <div className="text-left">
              <h3 className="text-xs font-black text-white uppercase">
                Prochaine étape
              </h3>
              <p className="text-[11px] text-zinc-400">
                Après confirmation, nous vous contacterons via WhatsApp ou
                Messenger pour finaliser le paiement D17.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 w-full pt-4">
          <Link
            href="/"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-xs font-black text-zinc-950 uppercase tracking-wider hover:bg-cyan-300 transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à la boutique
          </Link>
        </div>
      </div>
    </div>
  );
}
