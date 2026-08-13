import type { Metadata } from "next"
import { ShieldCheck, Truck, PackageCheck, Scale } from "lucide-react"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Legal & Shipping — Forgeworks",
  description:
    "How Forgeworks keeps everything legal: non-regulated components only, plus shipping and returns information.",
}

const SECTIONS = [
  {
    icon: Scale,
    title: "What we sell",
    body: [
      "Every product in our catalog is a non-regulated accessory, range aid, tool, or storage item. We do not manufacture, sell, or ship firearms, frames, receivers, or any serialized or otherwise regulated component.",
      "Because nothing we sell is legally a firearm, orders ship directly to you — no FFL transfer, no background check, and no serialization required.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Your responsibility",
    body: [
      "Laws vary by state and municipality. While our products are non-regulated at the federal level, you are responsible for confirming that any item is legal to own and use where you live.",
      "You must be of legal age to purchase. Nothing on this site constitutes legal advice.",
    ],
  },
  {
    icon: Truck,
    title: "Shipping",
    body: [
      "Items are printed to order. Most ship within 2–3 business days; made-to-fit items such as holsters ship within 3–5 business days.",
      "US orders over $75 ship free. Tracking is emailed as soon as your order leaves the shop.",
    ],
  },
  {
    icon: PackageCheck,
    title: "Returns",
    body: [
      "Unused items in original condition can be returned within 30 days for a refund of the product cost.",
      "Because they are printed to order, custom-fit items are covered by a fitment guarantee: if it doesn't fit the model you selected, we'll reprint or refund it.",
    ],
  },
]

export default function LegalPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
        <p className="label-mono text-primary">Policy</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-balance md:text-4xl">
          Legal &amp; Shipping
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
          We keep it simple and above board: we only make legal, non-regulated
          gear. Here&apos;s exactly what that means for your order.
        </p>

        <div className="mt-12 space-y-10">
          {SECTIONS.map((section) => (
            <section key={section.title} className="border-t border-border pt-8">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-primary/40 bg-primary/10 text-primary">
                  <section.icon className="h-5 w-5" />
                </span>
                <h2 className="text-lg font-semibold tracking-tight">
                  {section.title}
                </h2>
              </div>
              <div className="mt-4 space-y-3">
                {section.body.map((p) => (
                  <p key={p} className="text-sm leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
