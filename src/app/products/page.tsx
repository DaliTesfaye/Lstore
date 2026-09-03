import { createClient } from "@/lib/supabase/server";
import { ProductsClient } from "./ProductsClient";

export default async function ProductsPage() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  const allProducts = products || [];

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col pt-20">
      <main className="flex-1">
        <ProductsClient products={allProducts} />
      </main>
    </div>
  );
}
