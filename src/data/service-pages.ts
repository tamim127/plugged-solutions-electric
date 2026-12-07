import type { CardItem, Point, ProjectItem } from "@/components/site/Sections";
import type { IconName } from "@/components/site/icons";
import { img } from "./images";
import type { ServiceSlug } from "./site";

export type ServicePage = {
  metaTitle: string;
  metaDescription: string;
  hero: { title: string; text: string; image: string; alt: string; italic?: boolean };
  /** First item of the strip under the hero, when it differs from the default. */
  stripLead?: { icon: IconName; label: string };
  intro: { eyebrow: string; title: string; text: string; image?: string; alt?: string; cta?: string };
  grid: { eyebrow: string; title: string; text?: string; cols: 3 | 4 | 5; items: CardItem[] };
  band?: { eyebrow?: string; title: string; items: Point[]; steps?: boolean };
  beforeAfter?: boolean;
  projects: { eyebrow?: string; title: string; text?: string; items: ProjectItem[]; light?: boolean; cols?: 2 | 3 };
  process?: Point[];
  cta: { title: string; text: string };
};

export const servicePages: Record<ServiceSlug, ServicePage> = {
  "commercial-electrical": {
    metaTitle: "Commercial Electrical Services | Plugged Solutions LLC",
    metaDescription:
      "Electrical installations for new construction, renovations and tenant build-outs, plus troubleshooting, repairs and upgrades across Georgia.",
    hero: {
      title: "Commercial\n*Electrical Services*",
      text: "Electrical installations for new construction, renovations, and tenant build-outs, along with troubleshooting, repairs, equipment connections, and electrical upgrades.",
      image: img.commercialHero,
      alt: "Electrician pulling wire in a commercial building",
    },
    intro: {
      eyebrow: "Commercial Electrical Services",
      image: img.commercialIntro,
      alt: "Commercial office buildings at golden hour",
      title: "Built for Businesses,\nProperty Managers & Contractors",
      text: "Reliable, code-compliant electrical solutions for commercial properties of all sizes — from new construction and renovations to ongoing service, repairs, and system upgrades.",
    },
    grid: {
      eyebrow: "Our Commercial Capabilities",
      title: "What We *Handle*",
      cols: 4,
      items: [
        { icon: "hardhat", title: "New Construction Electrical Installations", image: img.newConstruction },
        { icon: "tools", title: "Renovations", image: img.renovationStuds },
        { icon: "building", title: "Tenant Build-Outs", image: img.officeGlass },
        { icon: "pulse", title: "Troubleshooting", image: img.troubleshooting },
        { icon: "wrench", title: "Repairs", image: img.breakerRepair },
        { icon: "plug", title: "Equipment Connections", image: img.equipmentMotors },
        { icon: "growth", title: "System Upgrades", image: img.systemUpgrade },
      ],
    },
    projects: {
      eyebrow: "Example Work",
      title: "Recent Commercial *Projects*",
      light: true,
      items: [
        { icon: "building", title: "Office Fit-Out", text: "Complete electrical build-out for a corporate office space, including power, lighting, and code-compliant systems.", image: img.officeFitout },
        { icon: "boxes", title: "Warehouse Power Upgrade", text: "Electrical system upgrade to support increased equipment load and operational demand in an active warehouse facility.", image: img.warehouseInterior },
        { icon: "cart", title: "Retail Tenant Build-Out", text: "Full electrical build-out for a new retail tenant, including power, lighting, and fixture connections.", image: img.retailStorefront },
      ],
    },
    process: [
      { icon: "chat", title: "Consult", text: "Discuss your project goals, needs, and timeline." },
      { icon: "clipboard", title: "Plan", text: "Provide a clear scope, solution, and estimate." },
      { icon: "hardhat", title: "Execute", text: "Perform professional, code-compliant electrical work." },
      { icon: "check", title: "Deliver", text: "Complete, test, and turn over a reliable system ready for use." },
    ],
    cta: {
      title: "Need Commercial\n*Electrical Support?*",
      text: "From new builds to upgrades and repairs, Plugged Solutions LLC delivers reliable, code-compliant commercial electrical services.",
    },
  },

  "residential-electrical": {
    metaTitle: "Residential Electrical Services | Plugged Solutions LLC",
    metaDescription:
      "Home wiring and installations, repairs, lighting, outlets and GFCIs, dedicated circuits and renovation work for homeowners across Georgia.",
    hero: {
      title: "Residential\n*Electrical Services*",
      text: "Electrical wiring and installations for new homes and renovations, along with repairs, lighting, outlets and GFCIs, dedicated circuits, and smaller installation projects.",
      image: img.heroResidential,
      alt: "Electrician installing an outlet in a home",
    },
    intro: {
      eyebrow: "Our Residential Services",
      title: "Residential Electrical Services",
      text: "Electrical wiring and installations for new homes and renovations, along with repairs, lighting, outlets and GFCIs, dedicated circuits, and smaller installation projects.",
      image: img.resIntro,
      alt: "Brick home with porch lights on at golden hour",
      cta: "Request a Residential Quote",
    },
    grid: {
      eyebrow: "Our Residential Services",
      title: "Complete Residential *Electrical Solutions*",
      text: "Safe, reliable, and code-compliant electrical services for your home — from new installations to repairs, upgrades, and renovation projects.",
      cols: 5,
      items: [
        { icon: "house", title: "Home Wiring & Installations", image: img.homeWiring },
        { icon: "bolt", title: "Repairs & Troubleshooting", image: img.homeRepair },
        { icon: "bulb", title: "Lighting & Outlets", image: img.kitchenPendants },
        { icon: "plug", title: "Dedicated Circuits", image: img.residentialPanel },
        { icon: "tools", title: "Renovation Work", image: img.renovationHome },
      ],
    },
    band: {
      eyebrow: "Why Homeowners Choose Us",
      title: "The Plugged Solutions\n*Homeowner Advantage*",
      items: [
        { icon: "shield", title: "Safe & Code-Compliant", text: "Work that meets current electrical codes and industry best practices." },
        { icon: "house", title: "Reliable & Professional", text: "On-time, respectful, and committed to quality in your home." },
        { icon: "gem", title: "Clean & Protective", text: "We treat your home with care, keeping work areas clean and organized." },
        { icon: "users", title: "Local & Trusted", text: "A Marietta-based team known for honest service and lasting results." },
      ],
    },
    projects: {
      eyebrow: "Recent Residential Projects",
      title: "Featured Home *Projects*",
      text: "A look at recent residential electrical work we've completed for homeowners across Marietta and throughout Georgia.",
      items: [
        { icon: "house", title: "Kitchen Electrical Upgrade", text: "New lighting, outlets, and dedicated circuits for a modern kitchen renovation.", image: img.kitchenUpgrade },
        { icon: "house", title: "New Home Electrical Installation", text: "Complete electrical wiring and fixture installation for a new construction home.", image: img.newHomeNight },
        { icon: "house", title: "Backyard Lighting & Outlets", text: "Outdoor lighting, GFCI outlets, and power for an outdoor living space.", image: img.backyardPatio },
      ],
    },
    cta: {
      title: "Need *Residential Electrical* Work?",
      text: "Get a fast, no-obligation quote for your home electrical project today.",
    },
  },

  "lighting-retrofits-led-upgrades": {
    metaTitle: "Lighting Retrofits & LED Upgrades | Plugged Solutions LLC",
    metaDescription:
      "Interior and exterior lighting installations, LED retrofits, parking lot lighting and exit and emergency lighting across Georgia.",
    hero: {
      title: "Lighting Retrofits &\n*LED Upgrades*",
      text: "New interior and exterior lighting installations, LED retrofits, parking lot lighting, and exit and emergency lighting.",
      image: img.heroLighting,
      alt: "Warehouse ceiling with bright LED high-bay lights",
    },
    intro: {
      eyebrow: "Our Lighting Solutions",
      image: img.lightingIntro,
      alt: "Building facade lit by LED lighting at night",
      title: "Energy-Efficient Lighting for\nCommercial & Residential Properties",
      text: "Upgrading your lighting improves energy efficiency, lowers operating costs, enhances safety, and creates a better environment for employees, customers, and residents. Plugged Solutions LLC delivers complete lighting solutions — from new installations to full LED retrofits.",
      cta: "Request a Lighting Quote",
    },
    grid: {
      eyebrow: "Our Lighting Services",
      title: "Complete *Lighting Solutions*",
      text: "Full-service lighting installations and upgrades for commercial, industrial, and residential properties.",
      cols: 5,
      items: [
        { icon: "lamp", title: "Interior Lighting", text: "New, energy-efficient lighting installations for offices, warehouses, and commercial spaces.", image: img.interiorLighting },
        { icon: "tower", title: "Exterior Lighting", text: "Durable, high-performance lighting for building exteriors, walkways, and perimeter areas.", image: img.exteriorLighting },
        { icon: "panel", title: "LED Retrofits", text: "Replace outdated lighting with energy-saving LED solutions that reduce costs and maintenance.", image: img.ledRetrofit },
        { icon: "car", title: "Parking Lot Lighting", text: "High-visibility, efficient lighting for parking lots that improves safety, security, and curb appeal.", image: img.parkingLotNight },
        { icon: "exit", title: "Exit & Emergency Lighting", text: "Code-compliant exit signs and emergency lighting to keep your property safe and prepared.", image: img.exitSign },
      ],
    },
    beforeAfter: true,
    projects: {
      eyebrow: "Recent Projects",
      title: "Featured *Lighting Projects*",
      text: "Real lighting upgrades for commercial and residential properties across Marietta and throughout Georgia.",
      cols: 2,
      items: [
        { icon: "store", title: "LED Warehouse Retrofit", text: "Full LED retrofit for a commercial warehouse, upgrading outdated lighting to energy-efficient, high-output LED fixtures.", image: img.ledWarehouse },
        { icon: "car", title: "Parking Lot Lighting Project", text: "New, high-efficiency LED parking lot lighting installation to improve safety, visibility, and security for a commercial property in Marietta.", image: img.lightingParkingProject },
      ],
    },
    cta: {
      title: "Upgrade Your *Lighting System*",
      text: "Improve efficiency, safety, and performance with a custom lighting solution from Plugged Solutions LLC.",
    },
  },

  "ev-charging-installation": {
    metaTitle: "EV Charging Installation | Plugged Solutions LLC",
    metaDescription:
      "Level 2 EV charger installations for homes, workplaces and commercial properties across Marietta and throughout Georgia.",
    hero: {
      title: "EV Charging\n*Installation*",
      text: "Level 2 charger installations for homes, workplaces, and commercial properties.",
      image: img.heroEv,
      alt: "Wall-mounted EV charger plugged into an electric car",
      italic: true,
    },
    intro: {
      eyebrow: "Our EV Charging Service",
      image: img.evIntro,
      alt: "EV charging stations at sunset",
      title: "Professional Level 2\nEV Charger Installation",
      text: "Plugged Solutions LLC installs safe, reliable, and code-compliant Level 2 EV charging stations for homes, workplaces, and commercial properties across Marietta and throughout Georgia.",
      cta: "Get Your EV Charger Installed",
    },
    grid: {
      eyebrow: "Our EV Charging Solutions",
      title: "Complete *EV Charging Services*",
      text: "Turnkey Level 2 EV charger installations designed for your home, business, or commercial facility.",
      cols: 4,
      items: [
        { icon: "house", title: "Home EV Charging", text: "Convenient, safe, and efficient Level 2 charger installations for your home.", image: img.evHomeGarage },
        { icon: "briefcase", title: "Workplace EV Charging", text: "Reliable EV charging solutions for offices, employee parking, and business facilities.", image: img.evWorkplace },
        { icon: "building", title: "Commercial Property Installations", text: "Scalable Level 2 charging infrastructure for retail, multifamily, hospitality, and industrial sites.", image: img.evCommercial },
        {
          icon: "ev",
          title: "Level 2 Charger Benefits",
          image: img.evCloseup,
          bullets: [
            "Faster charging (up to 10× Level 1)",
            "Convenient and reliable daily use",
            "Increases property value and appeal",
            "Supports employee, customer, and fleet needs",
          ],
        },
      ],
    },
    band: {
      eyebrow: "Our Installation Process",
      title: "A Simple,\nStreamlined\n*Installation Process*",
      steps: true,
      items: [
        { icon: "chats", title: "Consultation", text: "Discuss your charging needs, location, and goals." },
        { icon: "clipboard", title: "Site Review", text: "Assess your electrical capacity, layout, and installation requirements." },
        { icon: "tools", title: "Installation", text: "Professional, code-compliant Level 2 charger installation by licensed electricians." },
        { icon: "shield", title: "Testing", text: "System testing and verification to ensure safe, reliable operation." },
      ],
    },
    projects: {
      eyebrow: "Recent EV Charging Projects",
      title: "Featured *EV Charging Projects*",
      text: "See how Plugged Solutions LLC delivers reliable, professional EV charging installations across Marietta and throughout Georgia.",
      items: [
        { icon: "house", title: "Home Garage Installation", text: "Level 2 EV charger installation for a Marietta homeowner, providing faster and more convenient charging at home.", image: img.evProjHome },
        { icon: "briefcase", title: "Office Parking Area", text: "Multi-station Level 2 installation for a local office, enabling convenient and reliable charging for employees.", image: img.evProjOffice },
        { icon: "building", title: "Commercial Site Installation", text: "Scalable Level 2 charging solution for a commercial property, supporting customers, employees, and fleet vehicles.", image: img.evProjCommercial },
      ],
    },
    cta: {
      title: "Ready to Install a *Level 2 EV Charger?*",
      text: "Get a professional EV charging solution for your home, business, or commercial property.",
    },
  },

  "low-voltage-communications-wiring": {
    metaTitle: "Low-Voltage & Communications Wiring | Plugged Solutions LLC",
    metaDescription:
      "Low-voltage cabling, communications wiring, and wiring for building automation and electrical controls across Georgia.",
    hero: {
      title: "Low-Voltage &\nCommunications\n*Wiring*",
      text: "Low-voltage cabling, communications wiring, and wiring for building automation and electrical controls.",
      image: img.heroLowvoltage,
      alt: "Network rack with blue data cables",
    },
    intro: {
      eyebrow: "Our Electrical Services",
      image: img.lvIntro,
      alt: "Network equipment room with cable ladders",
      title: "Low-Voltage &\nCommunications Wiring",
      text: "Installation of low-voltage cabling, communications wiring, and wiring for building automation and electrical controls to keep your facility connected, intelligent, and efficient.",
    },
    grid: {
      eyebrow: "Our Services",
      title: "Our Low-Voltage & *Communications Services*",
      cols: 4,
      items: [
        { icon: "cable", title: "Low-Voltage Cabling", text: "Structured cabling for voice, data, security, AV, and other low-voltage systems.", image: img.lvCabling },
        { icon: "wifi", title: "Communications Wiring", text: "Network, data, and telecom wiring to keep your team, systems, and facilities connected.", image: img.commSwitch },
        { icon: "network", title: "Building Automation Wiring", text: "Wiring for building automation systems (BAS), HVAC controls, and integrated facility management.", image: img.buildingAutomation },
        { icon: "gear", title: "Electrical Controls Wiring", text: "Wiring for control panels, relays, sensors, and industrial and commercial control systems.", image: img.controlsWiring },
      ],
    },
    band: {
      eyebrow: "Common Use Cases",
      title: "Where Our Wiring\nSolutions *Deliver\nValue*",
      items: [
        { icon: "building", title: "Office Spaces", text: "Reliable network, AV, and building system wiring for modern workplaces." },
        { icon: "gear", title: "Facilities", text: "Low-voltage and control wiring to keep your facility systems running efficiently and reliably." },
        { icon: "store", title: "Commercial Environments", text: "Scalable cabling and communications infrastructure for retail, healthcare, education, and other commercial spaces." },
      ],
    },
    projects: {
      eyebrow: "Recent Projects",
      title: "Featured *Projects*",
      text: "A look at our low-voltage, communications, and controls wiring work across offices, facilities, and commercial environments.",
      items: [
        { icon: "server", title: "Network Rack Cabling", text: "Structured network cabling installation for a multi-tenant office space in Marietta.", image: img.networkRack },
        { icon: "bolt", title: "Control Panel Wiring", text: "Electrical controls and automation wiring for a commercial facility upgrade.", image: img.controlPanel },
        { icon: "router", title: "Communications Infrastructure", text: "Low-voltage and communications wiring to support voice, data, and building systems across a commercial campus.", image: img.cableTray },
      ],
    },
    cta: {
      title: "Need Professional *Wiring Infrastructure?*",
      text: "Let's design and install the right low-voltage, communications, and control wiring solution for your space.",
    },
  },

  "generators-backup-power": {
    metaTitle: "Generators & Backup Power | Plugged Solutions LLC",
    metaDescription:
      "Standby generator electrical installations, backup power connections and automatic transfer switches for homes and businesses across Georgia.",
    hero: {
      title: "Generators &\n*Backup Power*",
      text: "Standby generator electrical installations, backup power connections, and automatic transfer switches.",
      image: img.heroGenerator,
      alt: "Standby generator beside a home at dusk",
    },
    intro: {
      eyebrow: "Our Generator & Backup Power Services",
      image: img.genIntro,
      alt: "One home lit during a neighborhood power outage",
      title: "Dependable Backup Power\nfor Homes & Businesses",
      text: "Keep your property powered, protected, and operational with professional generator and backup power solutions from Plugged Solutions LLC. We design and install reliable systems tailored to your power needs, from standby generators to automatic transfer switches.",
      cta: "Request a Quote",
    },
    grid: {
      eyebrow: "Our Generator Services",
      title: "Complete *Backup Power Solutions*",
      text: "Professional installation and integration of generators, backup power systems, and automatic transfer switches for seamless, worry-free power when you need it most.",
      cols: 3,
      items: [
        { icon: "bolt", title: "Standby Generator Installation", text: "Expert installation of whole-home and business standby generators for automatic, long-term power protection.", image: img.generatorBrick },
        { icon: "plug", title: "Backup Power Connections", text: "Safe, code-compliant backup power connections to keep critical systems online during an outage.", image: img.commercialGenerator },
        { icon: "refresh", title: "Automatic Transfer Switches", text: "Professional installation of automatic transfer switches (ATS) for seamless, hands-free power transitions.", image: img.ats },
      ],
    },
    band: {
      eyebrow: "The Plugged Solutions Advantage",
      title: "The Benefits of\n*Backup Power*",
      items: [
        { icon: "shield", title: "Reliability", text: "Keep essential systems running when the grid goes down." },
        { icon: "timer", title: "Readiness", text: "Be prepared for storms, outages, and unexpected power loss." },
        { icon: "badge", title: "Peace of Mind", text: "Protect your home, business, and the people who depend on you." },
      ],
    },
    projects: {
      eyebrow: "Recent Projects",
      title: "Featured *Projects*",
      text: "A look at our recent generator and backup power installations across Marietta and throughout Georgia.",
      items: [
        { icon: "house", title: "Residential Standby Generator", text: "Whole-home standby generator installation providing automatic backup power and peace of mind for a Marietta homeowner.", image: img.resGenerator },
        { icon: "building", title: "Commercial Backup Power", text: "Backup generator and power connection for a commercial facility, ensuring continuous operations during outages.", image: img.commercialBackup },
        { icon: "bolt", title: "ATS Upgrade", text: "Automatic transfer switch upgrade for a business property, delivering faster, more reliable power transitions.", image: img.atsUpgrade },
      ],
    },
    cta: {
      title: "Protect Your Property with\n*Reliable Backup Power*",
      text: "Talk to our team about a standby generator or backup power system sized for your property.",
    },
  },

  "electrical-panels-switchgear": {
    metaTitle: "Electrical Panels & Switchgear | Plugged Solutions LLC",
    metaDescription:
      "Design, installation, replacement and upgrade of electrical panels, switchgear and commercial electrical distribution systems across Georgia.",
    hero: {
      title: "Electrical Panels &\n*Switchgear*",
      text: "Design, installation, replacement, and upgrade of electrical panels, switchgear, and commercial electrical distribution systems for safe, reliable, and efficient power.",
      image: img.heroSwitchgear,
      alt: "Row of industrial switchgear cabinets",
    },
    stripLead: { icon: "gear", label: "Electrical Panels & Switchgear" },
    intro: {
      eyebrow: "Our Electrical Panel & Switchgear Services",
      image: img.panelsIntro,
      alt: "Electrical service equipment outside an industrial facility",
      title: "Power Distribution Solutions\nfor Commercial Facilities",
      text: "From panel replacements and service upgrades to switchgear installation and full commercial electrical distribution, Plugged Solutions LLC delivers code-compliant, high-performance systems that keep your business powered, protected, and ready for growth.",
    },
    grid: {
      eyebrow: "Our Core Services",
      title: "Electrical Panels & Switchgear *Services*",
      cols: 4,
      items: [
        { icon: "clipboard", title: "Panel Replacements", text: "Safe, code-compliant replacement of outdated or undersized electrical panels to improve reliability, capacity, and safety.", image: img.panelReplacement },
        { icon: "bolt", title: "Service Upgrades", text: "Increase your electrical capacity to support new equipment, business growth, and higher power demands with professional service upgrades.", image: img.meterService },
        { icon: "building", title: "Switchgear Installation", text: "Expert installation and replacement of commercial switchgear for safe, scalable, and resilient power distribution.", image: img.switchgearRoom },
        { icon: "network", title: "Commercial Electrical Distribution", text: "Comprehensive electrical distribution solutions, including panelboards, switchboards, and feeder systems, customized for commercial facilities.", image: img.distribution },
      ],
    },
    band: {
      eyebrow: "The Plugged Solutions Advantage",
      title: "Why Choose Us for\n*Panels & Switchgear?*",
      items: [
        { icon: "shield", title: "Safety & Code Compliance", text: "Installations that meet current NEC and local code requirements." },
        { icon: "bars", title: "Reliable Performance", text: "Durable, properly sized systems for continuous, long-term operation." },
        { icon: "gear", title: "Scalable Solutions", text: "Flexible designs that support today's needs and tomorrow's growth." },
        { icon: "hardhat", title: "Experienced Commercial Team", text: "Skilled, licensed electricians with proven experience in complex commercial projects." },
      ],
    },
    projects: {
      eyebrow: "Featured Projects",
      title: "Recent Electrical Panel & Switchgear *Projects*",
      light: true,
      items: [
        { icon: "building", title: "Office Campus Panel Replacement", text: "Replaced aging electrical panels across a multi-building office campus, improving safety, reliability, and available capacity.", image: img.officeCampus },
        { icon: "bolt", title: "Service Upgrade – Industrial Facility", text: "Upgraded facility service and distribution to support new manufacturing equipment and increased power demand.", image: img.industrialService },
        { icon: "network", title: "Commercial Switchgear Installation", text: "Installed new medium-voltage switchgear and distribution equipment for a commercial property expansion.", image: img.switchgearInstall },
      ],
    },
    process: [
      { icon: "chat", title: "Consult", text: "Discuss your power needs, existing system, and project goals." },
      { icon: "clipboard", title: "Plan", text: "Develop a code-compliant solution, scope, and detailed estimate." },
      { icon: "hardhat", title: "Execute", text: "Perform professional installation with minimal disruption to your operations." },
      { icon: "check", title: "Deliver", text: "Test, commission, and verify performance for a safe, reliable system." },
    ],
    cta: {
      title: "Ready to Upgrade Your\n*Panels or Switchgear?*",
      text: "From panel replacements to full switchgear and distribution systems, Plugged Solutions LLC delivers the commercial electrical solutions your facility needs.",
    },
  },
};

export function isServiceSlug(value: string): value is ServiceSlug {
  return value in servicePages;
}
