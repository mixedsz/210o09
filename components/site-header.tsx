import Link from "next/link"
import { Crosshair, ArrowRight } from "lucide-react"

import { CATEGORY_ORDER, CATEGORY_LABELS } from "@/lib/products"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50">
      {/* Utility strip */}
      <div className="border-b border-border bg-secondary/60 backdrop-blur">
        <div className="mx-auto flex h-8 max-w-6xl items-center justify-between px-4">
          <p className="label-mono text-muted-foreground">
            Free US shipping over $75
          </p>
          <p className="label-mono hidden text-muted-foreground sm:block">
            Printed to order · Ships in 2–3 days
          </p>
          <p className="label-mono text-primary">Secure checkout · Stripe</p>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-primary/40 bg-primary/10 text-primary">
              <Crosshair className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-sm font-bold tracking-[0.22em] text-foreground">
                FORGEWORKS
              </span>
              <span className="label-mono mt-1 text-[0.6rem] text-muted-foreground">
                Additive Mfg. Div.
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {CATEGORY_ORDER.map((category) => (
              <Link
                key={category}
                href={`/#${category}`}
                className="label-mono text-muted-foreground transition-colors hover:text-primary"
              >
                {CATEGORY_LABELS[category]}
              </Link>
            ))}
            <span className="h-4 w-px bg-border" aria-hidden />
            <Link
              href="/legal"
              className="label-mono text-muted-foreground transition-colors hover:text-primary"
            >
              Legal
            </Link>
          </nav>

          <Link
            href="/#catalog"
            className="group inline-flex items-center gap-1.5 rounded-sm bg-primary px-4 py-2 label-mono text-primary-foreground transition-opacity hover:opacity-90"
          >
            Shop
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </header>
  )
}
