import { WishlistClient } from "./WishlistClient";

export default function WishlistPage() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col pt-4">
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-10 md:px-8">
        <div className="flex items-center gap-2.5 mb-8">
          <div className="h-4 w-1 bg-rose-500 rounded-full" />
          <h1 className="text-3xl font-black text-white uppercase tracking-tight">
            Ma Liste d'Envies
          </h1>
        </div>
        
        <WishlistClient />
      </main>
    </div>
  );
}
