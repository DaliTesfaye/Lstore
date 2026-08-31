"use client";

import Link from "next/link";
import { MessageCircle, Send, ShieldCheck, Mail, Phone, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-zinc-950 border-t border-zinc-800/80 text-zinc-400 text-sm">
      {/* Payment Badges Header Strip */}
      <div className="border-b border-zinc-900 bg-zinc-900/40 py-3">
        <div className="mx-auto max-w-7xl px-4 md:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-zinc-300">
            <ShieldCheck className="h-4 w-4 text-cyan-400" />
            <span>Paiement 100% Sécurisé en Tunisie</span>
          </div>
          
          <div className="flex items-center gap-3 text-xs font-extrabold text-zinc-400">
            <span className="rounded bg-zinc-800 px-2 py-1 border border-zinc-700 text-zinc-200">D17</span>
            <span className="rounded bg-zinc-800 px-2 py-1 border border-zinc-700 text-zinc-200">Sobflous</span>
            <span className="rounded bg-zinc-800 px-2 py-1 border border-zinc-700 text-zinc-200">Virement / Carte</span>
            <span className="rounded bg-zinc-800 px-2 py-1 border border-zinc-700 text-zinc-200">Espèces</span>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400 font-black text-zinc-950">
                L
              </div>
              <span className="text-xl font-black text-white tracking-wider">
                LSTORE<span className="text-cyan-400">.TN</span>
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Votre destination numéro 1 en Tunisie pour les jeux vidéo, cartes PSN, crédits FC 27 et abonnements aux meilleurs prix.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-3 border-l-2 border-cyan-400 pl-2">
              Boutique
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/catalog?category=psn_cards" className="hover:text-cyan-400 transition-colors">
                  Cartes PSN
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=fc_coins" className="hover:text-cyan-400 transition-colors">
                  FC 27 Coins
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=pre_orders" className="hover:text-cyan-400 transition-colors">
                  Précommandes GTA VI
                </Link>
              </li>
              <li>
                <Link href="/catalog?category=games" className="hover:text-cyan-400 transition-colors">
                  Clés Steam & Jeux PC
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Help */}
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-3 border-l-2 border-cyan-400 pl-2">
              Aide & Support
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/faq" className="hover:text-cyan-400 transition-colors">
                  Comment acheter ? (FAQ)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-cyan-400 transition-colors">
                  Conditions d'utilisation
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-cyan-400 transition-colors">
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-3 border-l-2 border-cyan-400 pl-2">
              Contact Direct
            </h4>
            <div className="space-y-2 text-xs mb-4">
              <a 
                href="https://wa.me/21600000000" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 text-emerald-400 font-bold hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp (+216 00 000 000)</span>
              </a>
              <div className="flex items-center gap-2 text-zinc-400">
                <Mail className="h-4 w-4 text-cyan-400" />
                <span>support@lstore.tn</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-2">
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors"
                aria-label="Instagram"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors"
                aria-label="Facebook"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 gap-2">
          <p>© {new Date().getFullYear()} LSTORE. Tous droits réservés.</p>
          <p className="flex items-center gap-1">
            Developed by <a href="https://dalixtech.me" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">Dali's Tech</a>
          </p>
        </div>
      </div>
    </footer>
  );
}