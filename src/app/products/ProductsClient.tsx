"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import type { Product } from "@/types/database";
import { ProductGrid } from "@/components/store/Product-grid";
import { Filter, ChevronDown } from "lucide-react";

interface ProductsClientProps {
  products: Product[];
}

function ProductsContent({ products }: ProductsClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  // Read state directly from URL
  const selectedCategory = searchParams.get("category") || "all";
  const sortBy = searchParams.get("sort") || "newest";
  const currentPage = Number(searchParams.get("page") || "1");
  const ITEMS_PER_PAGE = 12;

  // Helper to update URL params
  function updateParams(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === "all" || value === "newest" || value === "1") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }
    const qs = params.toString();
    router.push(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
  }

  // Get unique categories from products
  const rawCategories = Array.from(new Set(products.map((p) => p.category)));
  const categories = ["all", ...rawCategories];

  const isCategoryMatch = (prodCat: string, targetCat: string) => {
    if (targetCat === "all") return true;
    if (prodCat === targetCat) return true;
    if (
      (targetCat === "games" || targetCat === "cles_de_jeux") &&
      (prodCat === "games" || prodCat === "cles_de_jeux")
    ) {
      return true;
    }
    if (
      (targetCat === "gift_cards" || targetCat === "cartes_cadeaux") &&
      (prodCat === "gift_cards" || prodCat === "cartes_cadeaux")
    ) {
      return true;
    }
    return false;
  };

  // Apply filters
  const filteredProducts = products.filter((p) => isCategoryMatch(p.category, selectedCategory));

  // Apply sort
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "oldest":
        return new Date(a.created_at ?? 0).getTime() - new Date(b.created_at ?? 0).getTime();
      case "price-asc":
        return Number(a.price) - Number(b.price);
      case "price-desc":
        return Number(b.price) - Number(a.price);
      default: // newest
        return new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime();
    }
  });

  // Calculate pagination
  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 shrink-0 space-y-8">
        <div className="flex items-center gap-2 pb-4 border-b border-zinc-800">
          <Filter className="h-5 w-5 text-cyan-400" />
          <h2 className="text-xl font-black text-white uppercase tracking-tight">Filtres</h2>
        </div>

        {/* Categories */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-zinc-400 uppercase">Catégories</h3>
          <div className="flex flex-col gap-2">
            {categories.map((category) => {
              const isActive = isCategoryMatch(category, selectedCategory) && 
                (category === "all" ? selectedCategory === "all" : true);

              return (
                <button
                  key={category}
                  onClick={() => updateParams({ category, page: null })}
                  className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-cyan-400/10 text-cyan-400 border border-cyan-400/20"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                  }`}
                >
                  {category === "all" ? "Toutes les catégories" : category.replace(/_/g, " ")}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sort */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-zinc-400 uppercase">Trier par</h3>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => updateParams({ sort: e.target.value, page: null })}
              className="w-full appearance-none bg-zinc-900 border border-zinc-800 text-white text-sm rounded-lg pl-4 pr-10 py-3 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all cursor-pointer"
            >
              <option value="newest">Plus récent</option>
              <option value="oldest">Plus ancien</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        <ProductGrid
          initialProducts={paginatedProducts}
          hideViewAll
        />

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center items-center gap-2">
            <button
              onClick={() => updateParams({ page: String(Math.max(1, currentPage - 1)) })}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900 text-sm font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-cyan-400 hover:text-cyan-400 transition-colors"
            >
              Précédent
            </button>
            <span className="text-sm text-zinc-400 font-medium px-4">
              Page {currentPage} sur {totalPages}
            </span>
            <button
              onClick={() => updateParams({ page: String(Math.min(totalPages, currentPage + 1)) })}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900 text-sm font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed hover:border-cyan-400 hover:text-cyan-400 transition-colors"
            >
              Suivant
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function ProductsClient({ products }: ProductsClientProps) {
  return (
    <Suspense fallback={<div className="p-8 text-center text-zinc-400">Chargement...</div>}>
      <ProductsContent products={products} />
    </Suspense>
  );
}
