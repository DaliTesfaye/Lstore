import { FeaturedSection } from "@/components/store/Featured-section";
import { ProductGrid } from "@/components/store/Product-grid";
import { createClient } from "@/lib/supabase/server";

export default async function RootHomePage() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="min-h-screen bg-zinc-950">
      <FeaturedSection />
      <ProductGrid initialProducts={products || []} />
    </div>
  );
}