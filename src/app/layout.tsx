import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import {Header} from "@/components/store/Header";
import { Footer } from "@/components/store/Footer";
import { CartDrawer } from "@/components/store/cart-drawer";
 
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark">
      <body className={`${jakarta.className} bg-zinc-950 text-zinc-100 antialiased selection:bg-cyan-500 selection:text-zinc-950`}>
        <Header />
        {children}
        <CartDrawer />
        <Footer />
      </body>
    </html>
  );
}