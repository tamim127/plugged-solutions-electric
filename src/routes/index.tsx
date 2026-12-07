import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronsRight } from "lucide-react";
import {
  container, CtaBanner, FeatureBand, FeatureStrip, Hero, ImageCard, IntroBand, ProjectsSection, SectionTitle,
  type ProjectItem,
} from "@/components/site/Sections";
import type { IconName } from "@/components/site/icons";
import { img } from "@/data/images";
import type { ServiceSlug } from "@/data/site";
import { useBlocks } from "@/lib/use-cms";

const title = "Plugged Solutions LLC | Commercial & Residential Electrician in Georgia";
const description =
  "Plugged Solutions LLC provides commercial and residential electrical services across Marietta and throughout Georgia, from repairs and installations to major upgrades.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Built-in defaults. The Wix CMS (page "home") overrides any field that is set there.
const serviceCards: { slug: ServiceSlug; icon: IconName; title: string; image: string }[] = [
  { slug: "commercial-electrical", icon: "building", title: "Commercial Electrical Services", image: img.commercialInterior },
  { slug: "residential-electrical", icon: "house", title: "Residential Electrical Services", image: img.homeResidential },
  { slug: "lighting-retrofits-led-upgrades", icon: "bulb", title: "Lighting Retrofits & LED Upgrades", image: img.homeLighting },
  { slug: "ev-charging-installation", icon: "ev", title: "EV Charging Installation", image: img.homeEv },
  { slug: "low-voltage-communications-wiring", icon: "network", title: "Low-Voltage & Communications Wiring", image: img.homeLowvoltage },
  { slug: "generators-backup-power", icon: "bolt", title: "Generators & Backup Power", image: img.homeGenerator },
  { slug: "electrical-panels-switchgear", icon: "panel", title: "Electrical Panels & Switchgear", image: img.homePanels },
];

const featureDefaults: { icon: IconName; title: string; text: string }[] = [
  { icon: "house", title: "Commercial & Residential", text: "Experienced in both commercial and residential electrical work." },
  { icon: "gear", title: "Wide Range of Services", text: "From repairs and installations to major upgrades and new construction." },
  { icon: "shield", title: "Reliable & Professional", text: "Quality workmanship, safety-focused, and code-compliant." },
  { icon: "pin", title: "Local & Responsive", text: "Based in Marietta and proudly serving all of Georgia with quick, dependable service." },
];

const projectDefaults: ProjectItem[] = [
  { icon: "building", title: "Commercial Electrical Upgrade", text: "Upgraded electrical infrastructure for a commercial facility in the Greater Atlanta area.", image: img.homeProjCommercial },
  { icon: "bulb", title: "LED Parking Lot Retrofit", text: "Replaced outdated lighting with high-efficiency LED fixtures, improving safety and reducing energy costs.", image: img.homeProjParking },
  { icon: "bolt", title: "Standby Generator Installation", text: "Installed a standby generator for reliable backup power at a commercial property in Marietta.", image: img.homeProjGenerator },
];

function Index() {
  const b = useBlocks("home");

  const hero = b("hero", {
    title: "Powering Homes.\n*Powering Businesses.*",
    text: "Plugged Solutions LLC provides commercial and residential electrical services across Marietta and throughout Georgia, from electrical repairs and installations to major upgrades, renovations, and new construction projects.",
    image: img.heroElectrician,
    imageAlt: "Plugged Solutions electrician working on an electrical panel",
  });
  const intro = b("intro", {
    eyebrow: "About Plugged Solutions LLC",
    title: "Your Local Electrical Contracting Partner\nin Marietta, Georgia",
    text: "Plugged Solutions LLC is an electrical contracting company based in Marietta, Georgia. We serve commercial and residential clients throughout Georgia. Our work ranges from smaller service calls, repairs, and installations to larger electrical upgrades, renovations, and new construction projects.",
    buttonLabel: "Learn More About Us",
    link: "/about",
  });
  const servicesSection = b("services-section", {
    eyebrow: "Our Services",
    title: "Comprehensive *Electrical Services*",
    text: "From everyday electrical needs to complex, large-scale projects, Plugged Solutions LLC delivers safe, code-compliant, and reliable solutions for commercial and residential clients.",
  });
  const difference = b("difference", { eyebrow: "Why Choose Us", title: "The Plugged Solutions\nLLC *Difference*" });
  const projectsSection = b("projects-section", {
    eyebrow: "Recent Projects",
    title: "Featured Projects",
    text: "A look at some of our recent electrical projects for commercial and residential clients across Marietta and throughout Georgia.",
  });
  const cta = b("cta", {
    title: "Have an *Electrical Project?*",
    text: "Let's talk about your needs. Our team is ready to provide a custom solution and a competitive quote.",
  });

  const services = serviceCards.map((s) => {
    const card = b(`card-${s.slug}`, { icon: s.icon, title: s.title, image: s.image, link: "" });
    return { slug: s.slug, icon: card.icon as IconName, title: card.title, image: card.image };
  });
  const features = featureDefaults.map((f, i) => b(`feature-${i + 1}`, f));
  const projects = projectDefaults.map((p, i) => b(`project-${i + 1}`, p));

  return (
    <>
      <Hero title={hero.title} text={hero.text} image={hero.image} alt={hero.imageAlt} />
      <FeatureStrip />
      <IntroBand eyebrow={intro.eyebrow} title={intro.title} text={intro.text}>
        <Link to={intro.link as "/about"} className="btn-gold group">
          <span className="relative z-10">{intro.buttonLabel}</span>
          <ChevronsRight className="relative z-10 size-4.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={3} />
        </Link>
      </IntroBand>
      <div className="gold-line" />

      <section className="section-dark py-12 sm:py-14" aria-labelledby="services">
        <div className={container}>
          <SectionTitle id="services" eyebrow={servicesSection.eyebrow} title={servicesSection.title} text={servicesSection.text} />
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-7 xl:gap-3">
            {services.map((s, i) => (
              <ImageCard key={s.slug} item={s} to={{ slug: s.slug }} delay={i * 70} compact />
            ))}
          </div>
        </div>
      </section>

      <FeatureBand eyebrow={difference.eyebrow} title={difference.title} items={features} />

      <ProjectsSection eyebrow={projectsSection.eyebrow} title={projectsSection.title} text={projectsSection.text} items={projects} />

      <CtaBanner title={cta.title} text={cta.text} />
    </>
  );
}
