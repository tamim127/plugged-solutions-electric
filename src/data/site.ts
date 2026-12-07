export const contact = {
  company: "Plugged Solutions LLC",
  phone: "(678) 787-2022",
  phoneHref: "tel:+16787872022",
  email: "sjones@pluggedelectricians.com",
  addressLine1: "1445 Woodmont Lane NW Suite 2159",
  addressLine2: "Atlanta, GA 30318",
  serviceArea: "Serving All of Georgia",
} as const;

/** Logo served from public/logo.webp. */
export const logoSrc = "/logo.webp";

export type ServiceSlug =
  | "commercial-electrical"
  | "residential-electrical"
  | "lighting-retrofits-led-upgrades"
  | "ev-charging-installation"
  | "low-voltage-communications-wiring"
  | "generators-backup-power"
  | "electrical-panels-switchgear";

export const serviceLinks: { slug: ServiceSlug; label: string; cardLabel: string }[] = [
  { slug: "commercial-electrical", label: "Commercial Electrical Services", cardLabel: "Commercial Electrical Services" },
  { slug: "residential-electrical", label: "Residential Electrical Services", cardLabel: "Residential Electrical Services" },
  { slug: "lighting-retrofits-led-upgrades", label: "Lighting Retrofits & LED Upgrades", cardLabel: "Lighting Retrofits & LED Upgrades" },
  { slug: "ev-charging-installation", label: "EV Charging Installation", cardLabel: "EV Charging Installation" },
  { slug: "low-voltage-communications-wiring", label: "Low-Voltage & Communications Wiring", cardLabel: "Low-Voltage & Communications Wiring" },
  { slug: "generators-backup-power", label: "Generators & Backup Power", cardLabel: "Generators & Backup Power" },
  { slug: "electrical-panels-switchgear", label: "Electrical Panels & Switchgear", cardLabel: "Electrical Panels & Switchgear" },
];
