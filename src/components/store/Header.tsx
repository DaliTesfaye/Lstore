"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Search, 
  ShoppingCart, 
  Heart, 
  User, 
  Globe, 
  Menu, 
  Sparkles,
  Flame,
  Gamepad2,
  LogOut,
  Shield
} from "lucide-react";
import { useCartStore } from "../../../store/use-cart-store";
import { useWishlistStore } from "../../../store/use-wishlist-store";
import { createClient } from "@/lib/supabase/client";

export function Header({ initialUser, initialIsAdmin }: { initialUser: any, initialIsAdmin: boolean }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const [user, setUser] = useState<any>(initialUser);
  const [isAdmin, setIsAdmin] = useState(initialIsAdmin);
  const { openCart, getTotalItems } = useCartStore();
  const wishlistItems = useWishlistStore((state) => state.items);
  
  // Prevent hydration mismatch
  React.useEffect(() => {
    setIsMounted(true);
    // If we wanted to refresh client side, we could do it here, but initial props are reliable.
  }, []);

  const totalItems = isMounted ? getTotalItems() : 0;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
      {/* Top Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-3.5 md:px-8">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600 text-zinc-950 shadow-[0_0_20px_rgba(6,182,212,0.35)] group-hover:scale-105 transition-transform duration-200">
            <Gamepad2 className="h-6 w-6 fill-current" />
          </div>
          <span className="text-2xl font-black tracking-tight text-white uppercase">
            L<span className="text-cyan-400">store</span>
          </span>
        </Link>

        {/* Eneba-Style Search Bar */}
        <div className="relative flex-1 max-w-2xl hidden sm:block">
          <div className="relative flex items-center">
            <Search className="absolute left-4 h-4.5 w-4.5 text-zinc-400" />
            <input
              type="text"
              placeholder="Rechercher des jeux, cartes PSN, FC Coins..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900/90 pl-11 pr-12 text-sm text-zinc-100 placeholder:text-zinc-500 placeholder:font-normal focus:border-cyan-500 focus:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all"
            />
          </div>
        </div>

        {/* Right Actions Block */}
        <div className="flex items-center gap-3 shrink-0">
          
          {/* Search Toggle (Mobile) */}
          <button className="sm:hidden flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors">
            <Search className="h-5 w-5" />
          </button>
          
          {/* Region / Currency */}
          <div className="hidden lg:flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-xs text-zinc-300">
            <Globe className="h-4 w-4 text-cyan-400" />
            <span className="text-cyan-400 font-bold">TND</span>
          </div>

          {/* Wishlist Button */}
          <Link href="/wishlist">
            <button className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-all cursor-pointer">
              <Heart className="h-5 w-5" />
              {isMounted && wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-xs font-black text-white ring-2 ring-zinc-950 animate-in zoom-in-50">
                  {wishlistItems.length}
                </span>
              )}
            </button>
          </Link>

          {/* Cart Drawer Trigger */}
          <button 
            onClick={openCart} 
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-all cursor-pointer"
            aria-label="Ouvrir le panier"
          >
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-400 px-1 text-xs font-black text-zinc-950 ring-2 ring-zinc-950 animate-in zoom-in-50">
                {totalItems}
              </span>
            )}
          </button>

          {/* Separator */}
          <div className="hidden sm:block h-6 w-px bg-zinc-800 mx-1" />

          {/* Auth Button / User Profile */}
          {user ? (
            <div className="flex items-center gap-2">
              {isAdmin && (
                <Link href="/admin">
                  <button className="hidden sm:flex items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 h-11 text-sm font-bold text-rose-400 hover:bg-rose-500/20 transition-all">
                    <Shield className="h-4 w-4" />
                    <span>Admin</span>
                  </button>
                </Link>
              )}
              <Link href="/dashboard">
                <button className="flex h-11 items-center gap-2 rounded-xl border border-zinc-800 bg-cyan-400/10 px-4 text-sm font-bold text-cyan-400 hover:bg-cyan-400/20 transition-all">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">Mon Espace</span>
                </button>
              </Link>
              <form action="/auth/signout" method="post">
                <button 
                  title="Se déconnecter"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/50 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </form>
            </div>
          ) : (
            <Link href="/login">
              <button className="flex h-11 items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-4 text-sm font-bold text-zinc-100 hover:bg-zinc-800 hover:border-zinc-700 transition-all">
                <User className="h-4 w-4 text-cyan-400" />
                <span className="hidden sm:inline">Connexion</span>
              </button>
            </Link>
          )}
        </div>
      </div>

      {/* Sub-Header Category Navigation */}
      <div className="border-t border-zinc-800/60 bg-zinc-950/60">
        <div className="mx-auto flex max-w-7xl items-center gap-7 overflow-x-auto px-4 py-2.5 text-sm text-zinc-400 scrollbar-none md:px-8">
          
          <button className="flex items-center gap-2 text-white font-bold hover:text-cyan-400 transition-colors whitespace-nowrap pr-4 border-r border-zinc-800">
            <Menu className="h-4 w-4 text-cyan-400" />
            <span>Catégories</span>
          </button>

          <Link href="/products?category=gift_cards" className="font-medium hover:text-white transition-colors whitespace-nowrap">
            Cartes PSN
          </Link>
          <Link href="/products?category=games" className="font-medium hover:text-white transition-colors whitespace-nowrap">
            Jeux
          </Link>
          <Link href="/products?category=keys" className="font-medium hover:text-white transition-colors whitespace-nowrap">
            Clés
          </Link>
          <Link href="/products?category=subscriptions" className="font-medium hover:text-white transition-colors whitespace-nowrap">
            Abonnements
          </Link>
          <Link href="/?tag=PROMO" className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-extrabold whitespace-nowrap ml-auto">
            <Sparkles className="h-4 w-4" />
            <span>Offres Spéciales -30%</span>
          </Link>

        </div>
      </div>
    </header>
  );
}