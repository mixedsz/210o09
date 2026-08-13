import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Check } from "lucide-react"

import { PRODUCTS, getProduct, CATEGORY_LABELS } from "@/lib/products"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BuyPanel } from "@/components/buy-panel"

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = getProduct(id)

  if (!product) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 label-mono text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to catalog
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Image + specs */}
          <div>
            <div className="relative aspect-square overflow-hidden rounded-md border border-border bg-secondary/40">
              <Image
                src={product.images[0] || "/placeholder.svg"}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute left-4 top-4">
                <span className="rounded-sm border border-primary/40 bg-background/80 px-2.5 py-1.5 label-mono text-primary backdrop-blur">
                  Ships Direct
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border">
              {product.specs.map((spec) => (
                <div key={spec.label} className="bg-card px-4 py-3">
                  <p className="label-mono text-muted-foreground">{spec.label}</p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Info + action */}
          <div>
            <p className="label-mono text-primary">
              {CATEGORY_LABELS[product.category]}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-balance">
              {product.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
              {product.description}
            </p>

            <ul className="mt-6 space-y-2.5">
              {product.details.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm leading-relaxed">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-foreground/90">{d}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <BuyPanel product={product} />
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
