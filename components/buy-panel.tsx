"use client"

import { useState } from "react"
import { Minus, Plus, ShoppingCart, X } from "lucide-react"

import { type Product, formatPrice } from "@/lib/products"
import { Button } from "@/components/ui/button"
import Checkout from "@/components/checkout"

const MAX_QUANTITY = 10

export function BuyPanel({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-md border border-border bg-card p-5">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-3xl font-bold text-foreground">
          {formatPrice(product.priceInCents)}
        </span>
        <span className="label-mono text-primary">{product.leadTime}</span>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <span className="label-mono text-muted-foreground">Qty</span>
        <div className="flex items-center rounded-sm border border-border">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-9 w-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-10 text-center font-mono text-sm">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
            className="flex h-9 w-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      <Button
        size="lg"
        className="mt-5 w-full font-semibold"
        onClick={() => setOpen(true)}
      >
        <ShoppingCart className="h-4 w-4" />
        Checkout · {formatPrice(product.priceInCents * quantity)}
      </Button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Secure card payment via Stripe. Ships within the US.
      </p>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-background/80 p-4 backdrop-blur"
          role="dialog"
          aria-modal="true"
          aria-label="Checkout"
        >
          <div className="relative my-8 w-full max-w-lg rounded-md border border-border bg-card p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold tracking-wide">
                Checkout — {product.name}
              </h2>
              <button
                type="button"
                aria-label="Close checkout"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <Checkout productId={product.id} quantity={quantity} />
          </div>
        </div>
      )}
    </div>
  )
}
