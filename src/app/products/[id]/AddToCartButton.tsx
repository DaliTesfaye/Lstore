"use client";

import { useState, useEffect } from "react";
import { ShoppingCart, Heart } from "lucide-react";
import { useCartStore } from "../../../../store/use-cart-store";
import { useWishlistStore } from "../../../../store/use-wishlist-store";
import type { Product } from "@/types/database";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [isMounted, setIsMounted] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const wishlistItems = useWishlistStore((state) => state.items);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="flex gap-4">
      <button
        onClick={() => addItem(product)}
        disabled={!product.is_available}
        className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 disabled:bg-zinc-800 disabled:text-zinc-500 py-4 text-sm font-black text-zinc-950 uppercase transition-all shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] disabled:shadow-none cursor-pointer active:scale-95"
      >
        <ShoppingCart className="h-5 w-5" />
        <span>Ajouter au panier</span>
      </button>
      
      <button 
        onClick={() => useWishlistStore.getState().toggleItem(product)}
        className={`flex items-center justify-center w-14 rounded-xl border transition-colors shadow-lg active:scale-95 ${
          isMounted && wishlistItems.some((item) => item.id === product.id)
            ? "bg-rose-500/20 border-rose-500 text-rose-500 hover:bg-rose-500/30"
            : "border-zinc-700 bg-zinc-900 hover:bg-zinc-800 hover:border-zinc-600 hover:text-white text-zinc-400"
        }`}
      >
        <Heart className={`h-5 w-5 ${isMounted && wishlistItems.some((item) => item.id === product.id) ? "fill-current" : ""}`} />
      </button>
    </div>
  );
}
