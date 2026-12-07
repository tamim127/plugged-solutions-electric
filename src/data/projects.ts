import type { IconName } from "@/components/site/icons";
import { img } from "./images";
import type { ServiceSlug } from "./site";

export type ProjectCategory = "commercial" | "residential" | "lighting" | "backup";

export const projectFilters: { key: "all" | ProjectCategory; label: string; icon?: IconName }[] = [
  { key: "all", label: "All Projects" },
  { key: "commercial", label: "Commercial", icon: "building" },
  { key: "residential", label: "Residential", icon: "house" },
  { key: "lighting", label: "Lighting", icon: "bulb" },
  { key: "backup", label: "Backup Power", icon: "bolt" },
];

export type Project = {
  title: string;
  text: string;
  icon: IconName;
  image: string;
  categories: ProjectCategory[];
  service: ServiceSlug;
};

export const projects: Project[] = [
  {
    title: "Commercial Electrical Upgrade",
    text: "Upgraded electrical infrastructure for a commercial facility in the Marietta area, including new panels, distribution, and code-compliant upgrades.",
    icon: "building",
    image: img.projCommercialUpgrade,
    categories: ["commercial"],
    service: "commercial-electrical",
  },
  {
    title: "LED Parking Lot Retrofit",
    text: "Replaced outdated lighting with high-efficiency LED fixtures, improving visibility, reducing energy costs, and lowering ongoing maintenance.",
    icon: "bulb",
    image: img.projParkingRetrofit,
    categories: ["lighting", "commercial"],
    service: "lighting-retrofits-led-upgrades",
  },
  {
    title: "Standby Generator Installation",
    text: "Installed a standby generator for reliable backup power at a commercial property in Marietta, keeping operations running during outages.",
    icon: "bolt",
    image: img.projGenerator,
    categories: ["backup", "commercial"],
    service: "generators-backup-power",
  },
  {
    title: "Residential Panel Upgrade",
    text: "Upgraded the home's electrical panel to safer, more reliable service, with added capacity for today's electrical needs and future expansion.",
    icon: "house",
    image: img.projResPanel,
    categories: ["residential"],
    service: "residential-electrical",
  },
  {
    title: "EV Charger Installation",
    text: "Installed a Level 2 EV charger for a home or workplace, providing convenient, fast, and safe electric vehicle charging with a code-compliant setup.",
    icon: "ev",
    image: img.projEv,
    categories: ["residential"],
    service: "ev-charging-installation",
  },
  {
    title: "Low-Voltage Cabling Project",
    text: "Installed structured wiring and communications cabling, including data, voice, and network infrastructure for a commercial office space.",
    icon: "network",
    image: img.projLowvoltage,
    categories: ["commercial"],
    service: "low-voltage-communications-wiring",
  },
];
