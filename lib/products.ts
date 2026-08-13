export type ProductCategory = "accessory" | "range" | "tool" | "storage"

export interface Product {
  id: string
  name: string
  /** Short one-line tagline for cards */
  tagline: string
  description: string
  /** Longer marketing copy for the detail page */
  details: string[]
  priceInCents: number
  images: string[]
  category: ProductCategory
  material: string
  leadTime: string
  /** Spec sheet fields for the mil-spec styling */
  specs: { label: string; value: string }[]
  inStock: boolean
}

// This array is the source of truth for the whole storefront.
// IDs passed to the Stripe checkout session are the same IDs used here,
// and the server re-derives the price from this array so it can't be tampered with.
// Every item here is a non-regulated, legal-to-ship 3D-printed product.
export const PRODUCTS: Product[] = [
  {
    id: "grip-panels",
    name: "Stipple Grip Panels",
    tagline: "Aggressive-texture replacement grip panels",
    description:
      "A pair of ergonomic replacement grip panels with an aggressive stipple texture for a secure, repeatable hold in any condition.",
    details: [
      "Printed in impact-resistant polymer with a high-grip stipple finish.",
      "Direct-fit replacement panels — no gunsmithing required.",
      "Ships directly to your door. Not a firearm or regulated component.",
    ],
    priceInCents: 3499,
    images: ["/products/grip-panels.png"],
    category: "accessory",
    material: "Impact-Resistant ABS",
    leadTime: "Ships in 2–3 days",
    specs: [
      { label: "Class", value: "Accessory" },
      { label: "Fitment", value: "Direct replacement" },
      { label: "Finish", value: "Stipple texture" },
      { label: "Sold as", value: "Pair" },
    ],
    inStock: true,
  },
  {
    id: "rail-covers",
    name: "M-LOK Rail Cover Set",
    tagline: "Modular handguard rail covers & panels",
    description:
      "A set of low-profile M-LOK rail covers to protect your hands and hardware while cleaning up the profile of any handguard.",
    details: [
      "Printed in heat-stable polymer that stays comfortable in any condition.",
      "Tool-free M-LOK attachment.",
      "Set of six panels. Not a regulated component.",
    ],
    priceInCents: 2499,
    images: ["/products/rail-covers.png"],
    category: "accessory",
    material: "Heat-Stable Polymer",
    leadTime: "Ships in 2–3 days",
    specs: [
      { label: "Class", value: "Accessory" },
      { label: "Standard", value: "M-LOK" },
      { label: "Count", value: "6 panels" },
      { label: "Install", value: "Tool-free" },
    ],
    inStock: true,
  },
  {
    id: "mag-baseplates",
    name: "Extended Magazine Baseplates",
    tagline: "Knurled floorplate extensions (set of 3)",
    description:
      "Knurled magazine baseplates for a more secure grip and faster, more positive seating. Snap-on accessory — ships direct.",
    details: [
      "Printed in reinforced polymer with a knurled grip surface.",
      "Snap-on replacement for standard baseplates.",
      "Set of three. Not a regulated part.",
    ],
    priceInCents: 1499,
    images: ["/products/mag-baseplates.png"],
    category: "accessory",
    material: "Reinforced Polymer",
    leadTime: "Ships in 2–3 days",
    specs: [
      { label: "Class", value: "Accessory" },
      { label: "Count", value: "3 baseplates" },
      { label: "Surface", value: "Knurled" },
      { label: "Install", value: "Snap-on" },
    ],
    inStock: true,
  },
  {
    id: "hand-stop",
    name: "M-LOK Hand Stop",
    tagline: "Barricade support & index hand stop",
    description:
      "A low-profile M-LOK hand stop that gives you a consistent index point and doubles as a barricade support.",
    details: [
      "Printed in carbon-reinforced polymer for a rigid, repeatable index.",
      "Bolts directly to any M-LOK slot with the included hardware.",
      "Rounded barricade edge for stable positional shooting.",
    ],
    priceInCents: 1799,
    images: ["/products/hand-stop.png"],
    category: "accessory",
    material: "Carbon-Reinforced Polymer",
    leadTime: "Ships in 2–3 days",
    specs: [
      { label: "Class", value: "Accessory" },
      { label: "Standard", value: "M-LOK" },
      { label: "Hardware", value: "Included" },
      { label: "Use", value: "Index / barricade" },
    ],
    inStock: true,
  },
  {
    id: "optic-covers",
    name: "Flip-Up Optic Lens Covers",
    tagline: "Red dot & scope lens protection",
    description:
      "Spring-loaded flip-up lens covers that keep dust, debris, and rain off your glass and pop clear the instant you need them.",
    details: [
      "Printed in a tough, weather-stable polymer with a sprung hinge.",
      "Fits common red dot and magnified optic housings.",
      "Set includes front and rear covers.",
    ],
    priceInCents: 2199,
    images: ["/products/optic-covers.png"],
    category: "accessory",
    material: "Weather-Stable Polymer",
    leadTime: "Ships in 2–3 days",
    specs: [
      { label: "Class", value: "Accessory" },
      { label: "Action", value: "Spring flip-up" },
      { label: "Count", value: "Front + rear" },
      { label: "Sealing", value: "Dust / splash" },
    ],
    inStock: true,
  },
  {
    id: "holster",
    name: "OWB Belt Holster",
    tagline: "Outside-waistband carry holster",
    description:
      "A rigid outside-the-waistband holster with an adjustable retention detent and belt clips for a secure, quiet draw.",
    details: [
      "Printed in a rigid, high-temperature polymer that holds its shape.",
      "Adjustable passive retention with an audible click on re-holster.",
      "Belt clips fit up to 1.75\" belts. Model-specific fitment at checkout.",
    ],
    priceInCents: 3999,
    images: ["/products/holster.png"],
    category: "accessory",
    material: "High-Temp Polymer",
    leadTime: "Ships in 3–5 days",
    specs: [
      { label: "Class", value: "Carry gear" },
      { label: "Carry", value: "OWB" },
      { label: "Retention", value: "Adjustable" },
      { label: "Belt", value: "Up to 1.75\"" },
    ],
    inStock: true,
  },
  {
    id: "snap-caps",
    name: "Inert Training Snap Caps",
    tagline: "Dummy rounds for dry-fire practice (set of 10)",
    description:
      "Brightly colored, completely inert dummy rounds for safe dry-fire practice, malfunction drills, and function checks.",
    details: [
      "Solid one-piece print — no primer, no powder, no metal case. Completely inert.",
      "High-visibility orange so they're never confused with live ammunition.",
      "Set of ten. A training aid, not ammunition.",
    ],
    priceInCents: 1299,
    images: ["/products/snap-caps.png"],
    category: "range",
    material: "Solid PLA+",
    leadTime: "Ships in 2–3 days",
    specs: [
      { label: "Class", value: "Training aid" },
      { label: "Count", value: "10 rounds" },
      { label: "State", value: "Fully inert" },
      { label: "Color", value: "Hi-vis orange" },
    ],
    inStock: true,
  },
  {
    id: "ammo-tray",
    name: "Range Ammo Loading Tray",
    tagline: "Reloading & range organization tray",
    description:
      "A stackable loading tray that keeps rounds upright and organized at the bench or on the line for faster, cleaner reloads.",
    details: [
      "Printed in durable polymer with beveled pockets for easy pickup.",
      "Stacks and nests for storage and transport.",
      "Universal pocket sizing fits common handgun and rifle calibers.",
    ],
    priceInCents: 1699,
    images: ["/products/ammo-tray.png"],
    category: "range",
    material: "Durable PETG",
    leadTime: "Ships in 2–3 days",
    specs: [
      { label: "Class", value: "Range gear" },
      { label: "Pockets", value: "50" },
      { label: "Feature", value: "Stackable" },
      { label: "Fit", value: "Multi-caliber" },
    ],
    inStock: true,
  },
  {
    id: "bench-block",
    name: "Armorer's Bench Block Kit",
    tagline: "Gunsmithing bench block & punch set",
    description:
      "A printed bench block and punch set for maintenance and assembly work. A workshop tool that keeps pins and springs under control.",
    details: [
      "Contoured cradle and pin channels for common maintenance tasks.",
      "Includes three non-marring punches.",
      "A workbench tool — completely unregulated.",
    ],
    priceInCents: 1999,
    images: ["/products/bench-block.png"],
    category: "tool",
    material: "Dense PLA+ / TPU",
    leadTime: "Ships in 2–3 days",
    specs: [
      { label: "Class", value: "Tool" },
      { label: "Includes", value: "Block + 3 punches" },
      { label: "Surface", value: "Non-marring" },
      { label: "Use", value: "Maintenance" },
    ],
    inStock: true,
  },
  {
    id: "pistol-stand",
    name: "Pistol Display Stand",
    tagline: "Angled cradle display stand",
    description:
      "A weighted, angled display cradle that shows off a handgun on your desk, safe shelf, or case without scratching the finish.",
    details: [
      "Printed in matte polymer with soft contact pads.",
      "Angled cradle presents the piece cleanly for display.",
      "Wide base resists tipping. Empty display use only.",
    ],
    priceInCents: 1599,
    images: ["/products/pistol-stand.png"],
    category: "storage",
    material: "Matte PLA+",
    leadTime: "Ships in 2–3 days",
    specs: [
      { label: "Class", value: "Display" },
      { label: "Pads", value: "Non-marring" },
      { label: "Base", value: "Weighted" },
      { label: "Use", value: "Display" },
    ],
    inStock: true,
  },
  {
    id: "wall-mount",
    name: "Rifle Wall Mount Hooks",
    tagline: "Horizontal wall display hooks (pair)",
    description:
      "A pair of felt-lined wall hooks for horizontally mounting a rifle or shotgun for clean, space-saving display or storage.",
    details: [
      "Printed in reinforced polymer rated for real hanging loads.",
      "Felt-lined cradle protects stock and forend finish.",
      "Hardware and a mounting template are included.",
    ],
    priceInCents: 2299,
    images: ["/products/wall-mount.png"],
    category: "storage",
    material: "Reinforced Polymer",
    leadTime: "Ships in 3–5 days",
    specs: [
      { label: "Class", value: "Storage" },
      { label: "Sold as", value: "Pair" },
      { label: "Lining", value: "Felt" },
      { label: "Hardware", value: "Included" },
    ],
    inStock: true,
  },
  {
    id: "edc-tray",
    name: "EDC Valet Dump Tray",
    tagline: "Everyday-carry organizer tray",
    description:
      "A compartmented valet tray that corrals your everyday carry — keys, wallet, light, and blade — in one clean landing spot.",
    details: [
      "Printed in matte gunmetal polymer with a soft-touch base.",
      "Segmented compartments keep gear from sliding around.",
      "Stacks flat and travels well in a range bag.",
    ],
    priceInCents: 1899,
    images: ["/products/edc-tray.png"],
    category: "storage",
    material: "Matte Polymer",
    leadTime: "Ships in 2–3 days",
    specs: [
      { label: "Class", value: "Organizer" },
      { label: "Compartments", value: "4" },
      { label: "Base", value: "Soft-touch" },
      { label: "Finish", value: "Gunmetal" },
    ],
    inStock: true,
  },
]

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100)
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  accessory: "Accessories",
  range: "Range & Training",
  tool: "Tools",
  storage: "Storage & Display",
}

export const CATEGORY_ORDER: ProductCategory[] = ["accessory", "range", "tool", "storage"]

export function getProductsByCategory(category: ProductCategory): Product[] {
  return PRODUCTS.filter((p) => p.category === category)
}
