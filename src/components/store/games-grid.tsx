"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, ShoppingCart, Eye, Sparkles, ChevronRight, Check } from "lucide-react";
import { useCartStore } from "../../../store/use-cart-store";
import { useWishlistStore } from "../../../store/use-wishlist-store";
import type { Product } from "@/types/database";

interface CategorySectionProps {
    title: string;
    categorySlug: string;
    products: Product[];
}

export function CategorySection({ title, categorySlug, products }: CategorySectionProps) {
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);
    const [isMounted, setIsMounted] = useState(false);
    const addItem = useCartStore((state) => state.addItem);
    const wishlistItems = useWishlistStore((state) => state.items);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!products || products.length === 0) return null;

    return (
        <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
            {/* Dynamic Section Header */}
            <div className="flex items-center justify-between mb-6 border-b border-zinc-800 pb-4">
                <div className="flex items-center gap-2.5">
                    <div className="h-4 w-1 bg-cyan-400 rounded-full" />
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                        {title}
                    </h2>
                </div>
                <Link
                    href={`/products?category=${categorySlug}`}
                    className="hidden sm:flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-wide"
                >
                    <span>Voir tout</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                </Link>
            </div>

            {/* Product Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {products.map((product) => {
                    const isHovered = hoveredCard === product.id;

                    return (
                        <div
                            key={product.id}
                            onMouseEnter={() => setHoveredCard(product.id)}
                            onMouseLeave={() => setHoveredCard(null)}
                            className={`group relative flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/90 transition-all duration-300 ${isHovered
                                ? "border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.15)] -translate-y-1"
                                : ""
                                }`}
                        >
                            {/* Card Image Container */}
                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                    style={{
                                        backgroundImage: `url('${product.image_url || "/placeholder-game.jpg"
                                            }')`,
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-80" />

                                {/* Tag Badge */}
                                {product.tag && (
                                    <div className="absolute top-2 left-2 z-10 flex items-center gap-1 rounded-md bg-cyan-400/90 px-2 py-0.5 text-[10px] font-black text-zinc-950 uppercase shadow">
                                        <Sparkles className="h-3 w-3" />
                                        <span>{product.tag}</span>
                                    </div>
                                )}

                                {/* Wishlist Button */}
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        useWishlistStore.getState().toggleItem(product);
                                    }}
                                    className={`absolute top-2 right-2 z-10 flex h-7 w-7 items-center justify-center rounded-lg border transition-colors ${
                                        isMounted && wishlistItems.some((item) => item.id === product.id)
                                            ? "bg-rose-500/20 border-rose-500 text-rose-500"
                                            : "bg-zinc-950/70 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
                                    }`}
                                    aria-label="Ajouter aux favoris"
                                >
                                    <Heart className={`h-4 w-4 ${isMounted && wishlistItems.some((item) => item.id === product.id) ? "fill-current" : ""}`} />
                                </button>

                                {/* Category Badge */}
                                <div className="absolute bottom-2 left-2 z-10 rounded bg-zinc-950/90 px-2 py-0.5 text-[10px] font-extrabold text-cyan-400 uppercase border border-zinc-800">
                                    {product.category.replace("_", " ")}
                                </div>
                            </div>

                            {/* Product Info Section */}
                            <div className="flex flex-1 flex-col justify-between p-3.5">
                                <div>
                                    <h3 className="text-sm font-black text-zinc-100 line-clamp-1 leading-snug mb-1 group-hover:text-cyan-400 transition-colors uppercase">
                                        {product.name}
                                    </h3>

                                    {product.description && (
                                        <p className="text-[11px] text-zinc-400 line-clamp-1 mb-2 font-medium">
                                            {product.description}
                                        </p>
                                    )}

                                    {product.specs && product.specs.length > 0 && (
                                        <div className="flex flex-wrap gap-1 mb-3">
                                            {product.specs.slice(0, 2).map((spec, index) => (
                                                <span
                                                    key={index}
                                                    className="inline-flex items-center gap-1 text-[9px] font-semibold text-zinc-400 bg-zinc-950 border border-zinc-800 px-1.5 py-0.5 rounded"
                                                >
                                                    <Check className="h-2.5 w-2.5 text-cyan-400" />
                                                    {spec}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Pricing & Actions */}
                                <div className="pt-2.5 border-t border-zinc-800/80">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="text-base font-black text-white leading-tight">
                                            {Number(product.price).toFixed(2)}{" "}
                                            <span className="text-xs text-cyan-400 font-bold">TND</span>
                                        </div>

                                        <span
                                            className={`text-[10px] font-extrabold uppercase ${product.is_available ? "text-emerald-400" : "text-rose-500"
                                                }`}
                                        >
                                            {product.is_available ? "En Stock" : "Rupture"}
                                        </span>
                                    </div>

                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => addItem(product)}
                                            disabled={!product.is_available}
                                            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 disabled:bg-zinc-800 disabled:text-zinc-500 py-2 text-xs font-black text-zinc-950 uppercase transition-all shadow-md cursor-pointer active:scale-95"
                                        >
                                            <ShoppingCart className="h-3.5 w-3.5" />
                                            <span>Ajouter</span>
                                        </button>
                                        <Link
                                            href={`/products/${product.id}`}
                                            className="flex items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 px-2.5 text-zinc-300 transition-colors"
                                        >
                                            <Eye className="h-3.5 w-3.5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Footer "Voir Tout" Action */}
            <div className="mt-8 flex justify-center">
                <Link href={`/products?category=${categorySlug}`}>
                    <button className="flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-8 py-3 text-sm font-extrabold text-white uppercase tracking-wider hover:border-cyan-400 hover:text-cyan-400 transition-all hover:scale-105 active:scale-95 shadow-lg">
                        <span>Voir plus de {title}</span>
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </Link>
            </div>
        </section>
    );
}