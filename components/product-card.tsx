import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { type Product, formatPrice, CATEGORY_LABELS } from "@/lib/products"

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-md border border-border bg-card transition-colors hover:border-primary/60"
    >
      <div className="relative aspect-square overflow-hidden border-b border-border bg-secondary/40">
        <Image
          src={product.images[0] || "/placeholder.svg"}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-sm border border-primary/40 bg-background/80 px-2 py-1 label-mono text-primary backdrop-blur">
            {CATEGORY_LABELS[product.category]}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="label-mono text-muted-foreground">{product.material}</p>
        <h3 className="mt-1.5 text-base font-semibold text-foreground text-balance">
          {product.name}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {product.tagline}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <span className="font-mono text-lg font-semibold text-foreground">
            {formatPrice(product.priceInCents)}
          </span>
          <span className="flex items-center gap-1 label-mono text-primary opacity-0 transition-opacity group-hover:opacity-100">
            View
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}
