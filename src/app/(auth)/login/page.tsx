import Link from "next/link";
import { ArrowLeft, User, KeyRound, Loader2 } from "lucide-react";
import { login } from "./actions";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4">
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
            Bon Retour
          </h1>
          <p className="text-sm text-zinc-400 mt-2">
            Connectez-vous pour suivre vos commandes.
          </p>
        </div>

        {/* Login Form */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-xl backdrop-blur-sm">
          <form className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
                Email
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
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
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">
                  Mot de passe
                </label>
                <Link href="/forgot-password" className="text-[10px] font-bold text-cyan-400 hover:underline">
                  Oublié ?
                </Link>
              </div>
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
              formAction={login}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 py-3 text-xs font-black text-zinc-950 uppercase tracking-wider transition-all hover:bg-cyan-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              Se connecter
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-zinc-400">
          Nouveau sur Lstore ?{" "}
          <Link href="/register" className="font-bold text-cyan-400 hover:underline">
            Créer un compte
          </Link>
        </p>
      </div>
    </div>
  );
}
