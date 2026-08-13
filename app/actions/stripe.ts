"use server"

import { stripe } from "@/lib/stripe"
import { getProduct } from "@/lib/products"

const MAX_QUANTITY = 10

export async function startCheckoutSession(productId: string, quantity: number) {
  const product = getProduct(productId)

  if (!product) {
    throw new Error(`Product with id "${productId}" not found`)
  }

  // Validate quantity server-side — never trust the client.
  const qty = Number.isInteger(quantity) ? quantity : 0
  if (qty < 1 || qty > MAX_QUANTITY) {
    throw new Error("Invalid quantity.")
  }

  const session = await stripe.checkout.sessions.create({
    // stripe-node v22 → API 2026-03-25.dahlia uses `embedded_page`.
    ui_mode: "embedded_page",
    redirect_on_completion: "never",
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: product.name,
            description: product.description,
          },
          // Price is re-derived on the server from the catalog.
          unit_amount: product.priceInCents,
        },
        quantity: qty,
      },
    ],
    mode: "payment",
    shipping_address_collection: { allowed_countries: ["US"] },
  })

  return session.client_secret
}
