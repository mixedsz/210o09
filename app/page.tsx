import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ShieldCheck, Boxes, Ruler, Truck } from "lucide-react"

import {
  CATEGORY_ORDER,
  CATEGORY_LABELS,
  getProductsByCategory,
} from "@/lib/products"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ProductCard } from "@/components/product-card"

const CATEGORY_BLURBS: Record<string, string> = {
  accessory: "Grips, covers, hand stops, and carry gear that bolt straight on.",
  range: "Training aids and bench gear to make range days faster and safer.",
  tool: "Workbench tooling for maintenance, assembly, and cleaning.",
  storage: "Stands, mounts, and organizers for the safe, wall, and desk.",
}

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="absolute inset-0">
            <Image
              src="/hero-printer.png"
              alt=""
              fill
              priority
              className="object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-32">
            <span className="label-mono inline-flex items-center gap-2 rounded-sm border border-primary/40 bg-primary/10 px-3 py-1.5 text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Additive Manufacturing · 100% Legal
            </span>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-6xl">
              Precision printed gear,
              <span className="text-primary"> engineered to spec.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Accessories, range gear, tooling, and storage — printed on
              calibrated industrial machines and shipped straight to your bench.
              No regulated parts, no gray areas. Just clean, functional hardware.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Shop the Catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                How We Print
              </Link>
            </div>
          </div>
        </section>

        {/* Feature strip */}
        <section className="border-b border-border bg-card/30">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px md:grid-cols-3">
            {[
              {
                icon: Ruler,
                title: "Tolerance Held",
                body: "Printed on calibrated industrial machines and dimensionally inspected.",
              },
              {
                icon: Boxes,
                title: "Reinforced Materials",
                body: "Carbon- and glass-filled polymers engineered for real-world stress.",
              },
              {
                icon: Truck,
                title: "Ships Direct",
                body: "Every item is a legal, non-regulated component shipped to your door.",
              },
            ].map((f) => (
              <div key={f.title} className="flex gap-4 px-4 py-8">
                <f.icon className="h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h3 className="text-sm font-semibold tracking-wide">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {f.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Catalog grouped by category */}
        <div id="catalog" className="scroll-mt-20">
          {CATEGORY_ORDER.map((category, index) => {
            const products = getProductsByCategory(category)
            if (products.length === 0) return null

            return (
              <section
                key={category}
                id={category}
                className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16"
              >
                <div className="flex flex-col gap-1">
                  <p className="label-mono text-primary">
                    {String(index + 1).padStart(2, "0")} — {CATEGORY_LABELS[category]}
                  </p>
                  <div className="flex flex-wrap items-end justify-between gap-2">
                    <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                      {CATEGORY_LABELS[category]}
                    </h2>
                    <span className="label-mono text-muted-foreground">
                      {products.length} {products.length === 1 ? "item" : "items"}
                    </span>
                  </div>
                  <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {CATEGORY_BLURBS[category]}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
