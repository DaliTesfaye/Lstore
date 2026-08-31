"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowLeft,
  ShoppingBag,
  User,
  Mail,
  Phone,
  MessageCircle,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useCartStore } from "../../../store/use-cart-store";
import { processCheckout } from "@/app/actions/checkout";

// ─── Zod Validation Schema ───────────────────────────────────────────────
const checkoutSchema = z.object({
  full_name: z
    .string()
    .min(3, "Le nom doit contenir au moins 3 caractères")
    .max(50, "Le nom ne doit pas dépasser 50 caractères"),
  email: z
    .string()
    .email("Veuillez entrer une adresse email valide"),
  phone_number: z
    .string()
    .regex(
      /^(\+216)?[0-9]{8}$/,
      "Numéro de téléphone invalide (ex: 12345678 ou +21612345678)"
    ),
  contact_platform: z.enum(["whatsapp", "messenger"], {
    message: "Veuillez choisir une plateforme de contact",
  }),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

// ─── Component ───────────────────────────────────────────────────────────
export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotalPrice, getTotalItems, clearCart } = useCartStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      contact_platform: "whatsapp",
    },
  });

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Step 2.4 — Execute Server Action
      const result = await processCheckout({
        fullName: data.full_name,
        email: data.email,
        phoneNumber: data.phone_number,
        contactPlatform: data.contact_platform,
        cartItems: items.map((i) => ({
          productId: Number(i.product.id),
          quantity: i.quantity,
        })),
      });

      if (result.success && result.orderCode) {
        clearCart();
        router.push(`/checkout/success?code=${result.orderCode}`);
      } else {
        setSubmitError(
          result.error || "Une erreur est survenue lors de la soumission. Veuillez réessayer."
        );
      }
    } catch {
      setSubmitError(
        "Une erreur inattendue est survenue lors de la soumission. Veuillez réessayer."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // ─── Empty Cart State ──────────────────────────────────────────────────
  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 md:px-8">
        <div className="flex flex-col items-center justify-center text-center space-y-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-600">
            <ShoppingBag className="h-10 w-10" />
          </div>
          <h1 className="text-xl font-black uppercase text-white tracking-wider">
            Votre panier est vide
          </h1>
          <p className="text-sm text-zinc-400 max-w-xs">
            Ajoutez des produits à votre panier avant de passer commande.
          </p>
          <Link
            href="/"
            className="mt-4 flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-xs font-black text-zinc-950 uppercase tracking-wider hover:bg-cyan-300 transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à la boutique
          </Link>
        </div>
      </div>
    );
  }

  // ─── Checkout Layout ───────────────────────────────────────────────────
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
      {/* Back Link */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-cyan-400 transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour à la boutique
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        {/* ── LEFT: Checkout Form ── */}
        <div className="lg:col-span-3 space-y-8">
          <div>
            <h1 className="text-2xl font-black uppercase text-white tracking-wider">
              Passer la commande
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Remplissez vos informations pour finaliser votre commande.
            </p>
          </div>

          <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* ── Personal Info Section ── */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 md:p-6 space-y-5">
              <h2 className="text-xs font-black uppercase text-white tracking-widest flex items-center gap-2 border-b border-zinc-800 pb-3">
                <User className="h-4 w-4 text-cyan-400" />
                Informations personnelles
              </h2>

              {/* Full Name */}
              <div className="space-y-1.5">
                <label
                  htmlFor="full_name"
                  className="block text-xs font-bold text-zinc-300 uppercase tracking-wider"
                >
                  Nom complet
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <input
                    id="full_name"
                    type="text"
                    placeholder="Ahmed Ben Ali"
                    {...register("full_name")}
                    className={`h-11 w-full rounded-xl border bg-zinc-900 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-1 transition-all ${
                      errors.full_name
                        ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/50"
                        : "border-zinc-800 focus:border-cyan-500 focus:ring-cyan-500/50"
                    }`}
                  />
                </div>
                {errors.full_name && (
                  <p className="flex items-center gap-1 text-[11px] text-rose-400 font-medium">
                    <AlertCircle className="h-3 w-3" />
                    {errors.full_name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="block text-xs font-bold text-zinc-300 uppercase tracking-wider"
                >
                  Adresse Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <input
                    id="email"
                    type="email"
                    placeholder="ahmed@email.com"
                    {...register("email")}
                    className={`h-11 w-full rounded-xl border bg-zinc-900 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-1 transition-all ${
                      errors.email
                        ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/50"
                        : "border-zinc-800 focus:border-cyan-500 focus:ring-cyan-500/50"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="flex items-center gap-1 text-[11px] text-rose-400 font-medium">
                    <AlertCircle className="h-3 w-3" />
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
                <label
                  htmlFor="phone_number"
                  className="block text-xs font-bold text-zinc-300 uppercase tracking-wider"
                >
                  Numéro de téléphone
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <input
                    id="phone_number"
                    type="tel"
                    placeholder="12 345 678"
                    {...register("phone_number")}
                    className={`h-11 w-full rounded-xl border bg-zinc-900 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-1 transition-all ${
                      errors.phone_number
                        ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/50"
                        : "border-zinc-800 focus:border-cyan-500 focus:ring-cyan-500/50"
                    }`}
                  />
                </div>
                {errors.phone_number && (
                  <p className="flex items-center gap-1 text-[11px] text-rose-400 font-medium">
                    <AlertCircle className="h-3 w-3" />
                    {errors.phone_number.message}
                  </p>
                )}
              </div>
            </div>

            {/* ── Contact Platform Section ── */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 md:p-6 space-y-4">
              <h2 className="text-xs font-black uppercase text-white tracking-widest flex items-center gap-2 border-b border-zinc-800 pb-3">
                <MessageCircle className="h-4 w-4 text-cyan-400" />
                Plateforme de contact
              </h2>
              <p className="text-xs text-zinc-500">
                Choisissez comment vous souhaitez être contacté pour la
                livraison de votre commande.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {/* WhatsApp Option */}
                <label
                  className={`relative flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-4 transition-all hover:bg-zinc-800/50 ${
                    errors.contact_platform
                      ? "border-rose-500"
                      : "border-zinc-800"
                  }`}
                >
                  <input
                    type="radio"
                    value="whatsapp"
                    {...register("contact_platform")}
                    className="peer sr-only"
                  />
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 peer-checked:bg-emerald-500/20 peer-checked:ring-2 peer-checked:ring-emerald-500/50 transition-all">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold text-zinc-300 peer-checked:text-white">
                    WhatsApp
                  </span>
                  <div className="absolute top-2 right-2 hidden peer-checked:block">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div className="absolute inset-0 rounded-xl border-2 border-transparent peer-checked:border-emerald-500/50 pointer-events-none transition-all" />
                </label>

                {/* Messenger Option */}
                <label
                  className={`relative flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-4 transition-all hover:bg-zinc-800/50 ${
                    errors.contact_platform
                      ? "border-rose-500"
                      : "border-zinc-800"
                  }`}
                >
                  <input
                    type="radio"
                    value="messenger"
                    {...register("contact_platform")}
                    className="peer sr-only"
                  />
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 peer-checked:bg-blue-500/20 peer-checked:ring-2 peer-checked:ring-blue-500/50 transition-all">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold text-zinc-300 peer-checked:text-white">
                    Messenger
                  </span>
                  <div className="absolute top-2 right-2 hidden peer-checked:block">
                    <CheckCircle2 className="h-4 w-4 text-blue-400" />
                  </div>
                  <div className="absolute inset-0 rounded-xl border-2 border-transparent peer-checked:border-blue-500/50 pointer-events-none transition-all" />
                </label>
              </div>

              {errors.contact_platform && (
                <p className="flex items-center gap-1 text-[11px] text-rose-400 font-medium">
                  <AlertCircle className="h-3 w-3" />
                  {errors.contact_platform.message}
                </p>
              )}
            </div>

            {/* ── Submit Error ── */}
            {submitError && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs font-medium text-rose-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {submitError}
              </div>
            )}

            {/* ── Submit Button (mobile-visible) ── */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 py-3.5 text-xs font-black text-zinc-950 uppercase tracking-wider transition-all hover:bg-cyan-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg lg:hidden"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Traitement en cours...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Confirmer la commande — {totalPrice.toFixed(2)} TND
                </>
              )}
            </button>
          </form>
        </div>

        {/* ── RIGHT: Order Summary Sidebar ── */}
        <div className="lg:col-span-2">
          <div className="sticky top-28 space-y-6">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
              {/* Summary Header */}
              <div className="p-5 border-b border-zinc-800 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400 text-zinc-950">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-xs font-black uppercase text-white tracking-wider leading-none">
                    Récapitulatif
                  </h2>
                  <span className="text-[10px] text-zinc-500 font-medium">
                    {totalItems} {totalItems > 1 ? "articles" : "article"}
                  </span>
                </div>
              </div>

              {/* Items List */}
              <div className="p-5 space-y-3.5 max-h-72 overflow-y-auto">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3"
                  >
                    <div className="relative h-12 w-12 rounded-lg overflow-hidden border border-zinc-800 bg-zinc-900 shrink-0">
                      <img
                        src={product.image_url || "/placeholder-game.jpg"}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-400 px-1 text-[10px] font-black text-zinc-950 ring-1 ring-zinc-950">
                        {quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-white truncate">
                        {product.name}
                      </h4>
                      <span className="text-[10px] font-bold text-cyan-400 uppercase">
                        {product.category.replace("_", " ")}
                      </span>
                    </div>
                    <span className="text-xs font-black text-white whitespace-nowrap">
                      {(Number(product.price) * quantity).toFixed(2)}{" "}
                      <span className="text-[10px] text-cyan-400">TND</span>
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="p-5 border-t border-zinc-800 space-y-3">
                <div className="flex items-center justify-between text-xs text-zinc-400 font-medium">
                  <span>Sous-total</span>
                  <span>{totalPrice.toFixed(2)} TND</span>
                </div>
                <div className="flex items-center justify-between text-xs text-zinc-400 font-medium">
                  <span>Livraison</span>
                  <span className="text-emerald-400 font-bold">Gratuite</span>
                </div>
                <div className="border-t border-zinc-800 pt-3 flex items-baseline justify-between">
                  <span className="text-xs font-black uppercase text-zinc-300">
                    Total
                  </span>
                  <div className="text-xl font-black text-white">
                    {totalPrice.toFixed(2)}{" "}
                    <span className="text-xs text-cyan-400">TND</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Submit Button */}
            <button
              type="submit"
              form="checkout-form"
              disabled={isSubmitting}
              className="hidden lg:flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 py-3.5 text-xs font-black text-zinc-950 uppercase tracking-wider transition-all hover:bg-cyan-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Traitement en cours...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Confirmer la commande
                </>
              )}
            </button>

            {/* Trust Badges */}
            <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-500 font-medium">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Paiement 100% sécurisé — D17 / Sobflous</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}