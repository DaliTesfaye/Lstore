"use client";

import React from "react";
import Link from "next/link";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck } from "lucide-react";
import { useCartStore } from "../../../store/use-cart-store";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice, getTotalItems } =
    useCartStore();

  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const totalPrice = isMounted ? getTotalPrice() : 0;
  const totalItems = isMounted ? getTotalItems() : 0;
  const mountedItems = isMounted ? items : [];

  if (!isOpen || !isMounted) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Slide-over Drawer Panel */}
      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md border-l border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400 text-zinc-950 font-black">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-black uppercase text-white tracking-wider leading-none">
                  Mon Panier
                </h2>
                <span className="text-xs text-zinc-400 font-medium">
                  {totalItems} {totalItems > 1 ? "articles" : "article"}
                </span>
              </div>
            </div>

            <button
              onClick={closeCart}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 divide-y divide-zinc-900">
            {mountedItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-600">
                  <ShoppingBag className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase text-white mb-1">
                    Votre panier est vide
                  </h3>
                  <p className="text-xs text-zinc-400 max-w-[220px]">
                    Ajoutez des jeux ou des cartes PSN pour commencer votre commande.
                  </p>
                </div>
                <button
                  onClick={closeCart}
                  className="mt-2 px-6 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-bold text-cyan-400 uppercase tracking-wider hover:border-cyan-400/50 transition-colors"
                >
                  Explorer la boutique
                </button>
              </div>
            ) : (
              mountedItems.map(({ product, quantity }) => (
                <div key={product.id} className="pt-4 first:pt-0 flex gap-3.5">
                  {/* Thumbnail */}
                  <div className="relative aspect-square h-20 rounded-lg overflow-hidden border border-zinc-800 bg-zinc-900 shrink-0">
                    <img
                      src={product.image_url || "/placeholder-game.jpg"}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Info & Quantity controls */}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-xs font-black uppercase text-white line-clamp-1">
                          {product.name}
                        </h4>
                        <button
                          onClick={() => removeItem(product.id)}
                          className="text-zinc-500 hover:text-rose-400 transition-colors"
                          aria-label="Supprimer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-[10px] font-bold text-cyan-400 uppercase">
                        {product.category.replace("_", " ")}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      {/* Quantity Stepper */}
                      <div className="flex items-center rounded-lg border border-zinc-800 bg-zinc-900 overflow-hidden">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="px-2 py-1 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-white">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="px-2 py-1 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      {/* Item Total */}
                      <div className="text-xs font-black text-white">
                        {(Number(product.price) * quantity).toFixed(2)}{" "}
                        <span className="text-[10px] text-cyan-400">TND</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {mountedItems.length > 0 && (
            <div className="p-4 sm:p-6 border-t border-zinc-800 bg-zinc-900/50 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Livraison Immédiate & Sécurisée
                </span>
                <span className="text-emerald-400 uppercase text-[10px]">D17 / Sobflous</span>
              </div>

              <div className="flex items-baseline justify-between pt-2 border-t border-zinc-800">
                <span className="text-xs font-black uppercase text-zinc-300">Total</span>
                <div className="text-xl font-black text-white">
                  {totalPrice.toFixed(2)} <span className="text-xs text-cyan-400">TND</span>
                </div>
              </div>

              <Link
                href="/checkout"
                onClick={closeCart}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 py-3.5 text-xs font-black text-zinc-950 uppercase tracking-wider transition-all shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Passer la commande</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}