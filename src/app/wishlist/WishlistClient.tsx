"use client";

import { useEffect, useState } from "react";
import { useWishlistStore } from "../../../store/use-wishlist-store";
import { ProductGrid } from "@/components/store/Product-grid";
import { Heart } from "lucide-react";
import Link from "next/link";

export function WishlistClient() {
  const [isMounted, setIsMounted] = useState(false);
  const items = useWishlistStore((state) => state.items);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className="text-zinc-400 font-medium">Chargement...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-24 w-24 rounded-full bg-zinc-900 flex items-center justify-center mb-6 border border-zinc-800">
          <Heart className="h-10 w-10 text-zinc-600" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2 uppercase tracking-wide">
          Votre liste d'envies est vide
        </h2>
        <p className="text-zinc-400 mb-8 max-w-md">
          Vous n'avez pas encore ajouté de produits à votre liste d'envies. Parcourez notre catalogue et cliquez sur le cœur pour sauvegarder vos articles préférés.
        </p>
        <Link href="/products">
          <button className="rounded-xl bg-cyan-400 hover:bg-cyan-300 px-8 py-3 text-sm font-black text-zinc-950 uppercase transition-all shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] cursor-pointer active:scale-95">
            Découvrir nos produits
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <ProductGrid initialProducts={items} hideViewAll={true} />
    </div>
  );
}
