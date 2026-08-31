import Link from "next/link";
import { ArrowLeft, User, KeyRound, Mail, Phone } from "lucide-react";
import { signup } from "../login/actions";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4 py-12">
      <div className="w-full max-w-sm space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-cyan-400 transition-colors mb-6">
            <ArrowLeft className="h-4 w-4" />
            Retour à la boutique
          </Link>
          <div className="flex justify-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600 text-zinc-950 shadow-[0_0_20px_rgba(6,182,212,0.35)]">
              <User className="h-6 w-6" />
            </div>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white uppercase">
            Créer un compte
          </h1>
          <p className="text-sm text-zinc-400 mt-2">
            Rejoignez Lstore pour gérer vos commandes.
          </p>
        </div>

        {/* Register Form */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-xl backdrop-blur-sm">
          <form className="space-y-4">
            
            <div className="space-y-1.5">
              <label htmlFor="full_name" className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
                Nom Complet
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <input
                  id="full_name"
                  name="full_name"
                  type="text"
                  required
                  placeholder="Ahmed Ben Ali"
                  className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="phone_number" className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
                Numéro de téléphone
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <input
                  id="phone_number"
                  name="phone_number"
                  type="tel"
                  required
                  placeholder="21 345 678"
                  className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="nom@email.com"
                  className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
                Mot de passe
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 focus:outline-none transition-all"
                />
              </div>
            </div>

            <button
              formAction={signup}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 py-3 text-xs font-black text-zinc-950 uppercase tracking-wider transition-all hover:bg-cyan-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              S'inscrire
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-zinc-400">
          Vous avez déjà un compte ?{" "}
          <Link href="/login" className="font-bold text-cyan-400 hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
