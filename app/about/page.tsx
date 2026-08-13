import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Layers, Gauge, FlaskConical } from "lucide-react"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "How We Print — Forgeworks",
  description:
    "Our additive manufacturing process: industrial machines, engineered polymers, and dimensional inspection on every part.",
}

const STEPS = [
  {
    icon: FlaskConical,
    title: "Engineered materials",
    body: "We print in carbon- and glass-filled polymers chosen per part — impact-resistant ABS for grips, high-temp polymer for holsters, dense PLA+ for tooling.",
  },
  {
    icon: Layers,
    title: "Industrial machines",
    body: "Parts run on calibrated industrial FDM printers with tuned temperature and flow, so layer adhesion and dimensional accuracy stay consistent batch to batch.",
  },
  {
    icon: Gauge,
    title: "Inspected to spec",
    body: "Every part is dimensionally checked against its model before it ships. Anything out of tolerance gets reprinted, not shipped.",
  },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-border">
          <div className="absolute inset-0">
            <Image
              src="/hero-printer.png"
              alt=""
              fill
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/50" />
          </div>
          <div className="relative mx-auto max-w-3xl px-4 py-20 md:py-28">
            <p className="label-mono text-primary">Process</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-balance md:text-5xl">
              How we print
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Forgeworks is a small additive-manufacturing shop making legal,
              non-regulated gear for shooters and builders. No overseas
              middlemen, no mystery plastic — just repeatable, inspected parts.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.title} className="bg-card p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-primary/40 bg-primary/10 text-primary">
                  <step.icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-base font-semibold tracking-tight">
                  {step.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start gap-4 rounded-md border border-border bg-card/50 p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight">Ready to build?</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Browse the full catalog and check out securely with a card.
              </p>
            </div>
            <Link
              href="/#catalog"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Shop the Catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
