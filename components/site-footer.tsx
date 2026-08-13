import Link from "next/link"
import { Crosshair, CreditCard, ShieldCheck, Truck } from "lucide-react"

import { CATEGORY_ORDER, CATEGORY_LABELS } from "@/lib/products"

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card/40">
      {/* Trust strip */}
      <div className="border-b border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px sm:grid-cols-3">
          {[
            { icon: Truck, title: "Ships Direct", body: "Printed to order, shipped across the US." },
            { icon: ShieldCheck, title: "Legal by Design", body: "Non-regulated components only." },
            { icon: CreditCard, title: "Secure Payment", body: "Card checkout powered by Stripe." },
          ].map((f) => (
            <div key={f.title} className="flex items-center gap-3 px-4 py-5">
              <f.icon className="h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-semibold tracking-wide">{f.title}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-primary/40 bg-primary/10 text-primary">
                <Crosshair className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold tracking-[0.22em]">FORGEWORKS</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Precision additive manufacturing for shooters and builders. Every
              product is a legal, non-regulated 3D-printed component — printed to
              order and shipped straight to your door.
            </p>
          </div>

          <div>
            <p className="label-mono text-primary">Catalog</p>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {CATEGORY_ORDER.map((category) => (
                <li key={category}>
                  <Link
                    href={`/#${category}`}
                    className="transition-colors hover:text-foreground"
                  >
                    {CATEGORY_LABELS[category]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-mono text-primary">Company</p>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="transition-colors hover:text-foreground">
                  How We Print
                </Link>
              </li>
              <li>
                <Link href="/legal" className="transition-colors hover:text-foreground">
                  Legal & Shipping
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-xs leading-relaxed text-muted-foreground">
            All products sold on this site are non-regulated accessories, range
            gear, tools, and storage items. We do not sell firearms, frames,
            receivers, or any serialized or regulated component. Buyers are
            responsible for compliance with all applicable federal, state, and
            local laws. You must be of legal age to purchase.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="label-mono text-muted-foreground">
              © {new Date().getFullYear()} Forgeworks
            </p>
            <p className="label-mono text-muted-foreground">
              Made in the USA · Printed to order
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
