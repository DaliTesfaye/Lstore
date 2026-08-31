import { z } from "zod";

export const checkoutSchema = z.object({
  fullName: z
    .string()
    .min(3, "Le nom complet doit contenir au moins 3 caractères"),
  email: z
    .string()
    .email("Veuillez entrer une adresse email valide"),
  phoneNumber: z
    .string()
    .regex(/^[0-9]{8}$/, "Le numéro de téléphone doit contenir 8 chiffres"),
  contactPlatform: z.enum(["whatsapp", "messenger"], {
    message: "Veuillez choisir WhatsApp ou Messenger",
  }),
  cartItems: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        quantity: z.number().int().positive(),
      })
    )
    .min(1, "Votre panier ne peut pas être vide"),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;