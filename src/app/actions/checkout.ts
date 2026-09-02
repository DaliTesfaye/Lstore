"use server";

import * as Sentry from "@sentry/nextjs";
import { checkoutSchema, type CheckoutInput } from "@/lib/validations/checkout";
import { createClient } from "@/lib/supabase/server";

export interface CheckoutResult {
  success: boolean;
  orderCode?: string;
  error?: string;
}

export async function processCheckout(input: CheckoutInput): Promise<CheckoutResult> {
  try {
    // 1. Server-side Input Validation via Zod
    const validatedData = checkoutSchema.parse(input);

    const supabase = await createClient();

    // 2. Fetch fresh prices & availability
    const productIds = validatedData.cartItems.map((item) => item.productId);
    const { data: dbProducts, error: fetchError } = await supabase
      .from("products")
      .select("id, name, price, is_available")
      .in("id", productIds);

    if (fetchError || !dbProducts || dbProducts.length === 0) {
      console.error("Product fetch error:", fetchError, "Products found:", dbProducts?.length);

      // Track DB fetch failure in Sentry
      Sentry.captureException(fetchError || new Error("Products not found"), {
        tags: { action: "processCheckout", step: "fetch_products" },
        extra: { productIds },
      });

      return {
        success: false,
        error: fetchError
          ? `DB Error: ${fetchError.message} (code: ${fetchError.code})`
          : `No products found for IDs: ${productIds.join(", ")}`,
      };
    }

    // Check availability & map real prices
    let calculatedTotal = 0;
    const orderItemsToInsert: {
      order_id?: number;
      product_id: number;
      quantity: number;
      price_at_purchase: number;
    }[] = [];

    for (const item of validatedData.cartItems) {
      const product = dbProducts.find((p) => p.id === item.productId);

      if (!product) {
        return {
          success: false,
          error: `Le produit avec l'ID ${item.productId} n'existe plus.`,
        };
      }

      if (!product.is_available) {
        return {
          success: false,
          error: `Le produit "${product.name}" est actuellement en rupture de stock.`,
        };
      }

      const itemTotalPrice = Number(product.price) * item.quantity;
      calculatedTotal += itemTotalPrice;

      orderItemsToInsert.push({
        product_id: product.id,
        quantity: item.quantity,
        price_at_purchase: Number(product.price),
      });
    }

    // 3. Insert order into `public.orders`
    const { data: newOrder, error: orderError } = await supabase
      .from("orders")
      .insert({
        full_name: validatedData.fullName,
        email: validatedData.email,
        phone_number: validatedData.phoneNumber,
        contact_platform: validatedData.contactPlatform,
        total_amount: calculatedTotal,
        status: "pending",
      })
      .select("id, order_code")
      .single();

    if (orderError || !newOrder) {
      console.error("Order insertion error:", orderError);

      // Track order creation failure in Sentry
      Sentry.captureException(orderError || new Error("Order creation failed"), {
        tags: { action: "processCheckout", step: "insert_order" },
        extra: { customerEmail: validatedData.email, calculatedTotal },
      });

      return {
        success: false,
        error: orderError
          ? `DB Error: ${orderError.message} (code: ${orderError.code})`
          : "Échec de la création de la commande. Veuillez réessayer.",
      };
    }

    // 4. Bulk insert order items
    const finalOrderItems = orderItemsToInsert.map((item) => ({
      ...item,
      order_id: newOrder.id,
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(finalOrderItems);

    if (itemsError) {
      console.error("Order items insertion error:", itemsError);

      Sentry.captureException(itemsError, {
        tags: { action: "processCheckout", step: "insert_order_items" },
        extra: { orderId: newOrder.id },
      });

      return {
        success: false,
        error: "Erreur lors de l'enregistrement des articles. Contactez le support.",
      };
    }

    // 5. Send Confirmation Email via Resend
    try {
      const { Resend } = require("resend");
      const { OrderConfirmationEmail } = require("@/emails/OrderConfirmationEmail");

      const resend = new Resend(process.env.RESEND_API_KEY);
      const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
      const verificationLink = `${baseUrl}/checkout/verify?code=${newOrder.order_code}`;

      await resend.emails.send({
        from: "LSTORE <onboarding@resend.dev>",
        to: validatedData.email,
        subject: `Confirmez votre commande LSTORE (${newOrder.order_code})`,
        react: OrderConfirmationEmail({
          customerName: validatedData.fullName,
          orderCode: newOrder.order_code,
          totalAmount: calculatedTotal,
          verificationLink,
        }),
      });
    } catch (emailError) {
      console.error("Failed to send confirmation email:", emailError);
      // Log email delivery failure without interrupting checkout
      Sentry.captureException(emailError, {
        tags: { action: "processCheckout", step: "send_email" },
        extra: { orderCode: newOrder.order_code, email: validatedData.email },
      });
    }

    // 6. Success
    return {
      success: true,
      orderCode: newOrder.order_code,
    };
  } catch (error: any) {
    if (error.errors) {
      return {
        success: false,
        error: error.errors[0]?.message || "Données de formulaire invalides.",
      };
    }

    console.error("Checkout server action error:", error);

    // Track unhandled standard execution errors
    Sentry.captureException(error, {
      tags: { action: "processCheckout", step: "unexpected_fatal" },
    });

    return {
      success: false,
      error: "Une erreur inattendue est survenue. Veuillez réessayer.",
    };
  }
}