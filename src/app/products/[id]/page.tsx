import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Sparkles } from "lucide-react";
import { AddToCartButton } from "./AddToCartButton";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailsPage({ params }: ProductPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-950 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back link */}
        <Link 
          href="/products" 
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-cyan-400 transition-colors mb-8 font-medium text-sm uppercase"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux produits
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image Section */}
          <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square w-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('${product.image_url || "/placeholder-game.jpg"}')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/80 via-transparent to-transparent" />
            
            {product.tag && (
              <div className="absolute top-6 left-6 z-10 flex items-center gap-2 rounded-lg bg-cyan-400/90 px-3 py-1.5 text-xs font-black text-zinc-950 uppercase shadow-lg">
                <Sparkles className="h-4 w-4" />
                <span>{product.tag}</span>
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="flex flex-col justify-center">
            {/* Category */}
            <div className="mb-4">
              <span className="inline-block rounded bg-zinc-900 px-3 py-1 text-xs font-extrabold text-cyan-400 uppercase border border-zinc-800 tracking-wider">
                {product.category.replace(/_/g, " ")}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
              {product.name}
            </h1>

            {/* Price & Status */}
            <div className="flex items-end gap-4 mb-8 pb-8 border-b border-zinc-800">
              <div className="text-4xl font-black text-white leading-none">
                {Number(product.price).toFixed(2)}{" "}
                <span className="text-xl text-cyan-400 font-bold">TND</span>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase border ${
                product.is_available 
                  ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20" 
                  : "bg-rose-500/10 text-rose-500 border-rose-500/20"
              }`}>
                {product.is_available ? "En Stock" : "Rupture de stock"}
              </div>
            </div>

            {/* Description */}
            {product.description && (
              <div className="mb-8">
                <h3 className="text-sm font-black text-zinc-400 uppercase tracking-wider mb-3">
                  Description
                </h3>
                <p className="text-zinc-300 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            {/* Specs */}
            {product.specs && product.specs.length > 0 && (
              <div className="mb-10">
                <h3 className="text-sm font-black text-zinc-400 uppercase tracking-wider mb-4">
                  Caractéristiques
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.specs.map((spec: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-cyan-400 shrink-0" />
                      <span className="text-sm font-medium text-zinc-300">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action Buttons (Client Component) */}
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
