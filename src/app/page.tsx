import { FeaturedSection } from "@/components/store/Featured-section";
import { CategorySection } from "@/components/store/games-grid";
import { ProductGrid } from "@/components/store/Product-grid";
import { createClient } from "@/lib/supabase/server";

export default async function RootHomePage() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  const allProducts = products || [];

  // 1. Filter Games
  const gameProducts = allProducts.filter(
    (product) => product.category === "games" || product.category === "cles_de_jeux"
  );

  // 2. Filter Gift Cards
  const giftCardProducts = allProducts.filter(
    (product) => product.category === "gift_cards" || product.category === "cartes_cadeaux"
  );

  return (
    <div className="min-h-screen bg-zinc-950">
      <FeaturedSection />
      {/* All Products Grid */}
      <ProductGrid initialProducts={allProducts} />
      {/* Category Section: Games */}
      <CategorySection
        title="Jeux & Clés Digitales"
        categorySlug="games"
        products={gameProducts.slice(0, 4)}
      />
      {/* Category Section: Gift Cards */}
      <CategorySection
        title="Gift Cards"
        categorySlug="gift_cards"
        products={giftCardProducts.slice(0, 4)}
      />
    </div>
  );
}