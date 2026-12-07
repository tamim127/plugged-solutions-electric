import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { Icon, type IconName } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { container, CtaBanner, FeatureBand, Hero, IntroBand, ProjectsSection } from "@/components/site/Sections";
import { Title } from "@/components/site/Title";
import { img } from "@/data/images";
import { useBlocks } from "@/lib/use-cms";

const title = "About Us | Plugged Solutions LLC";
const description =
  "Plugged Solutions LLC is an electrical contracting company based in Marietta, Georgia, serving commercial and residential clients throughout Georgia.";

export const Route = createFileRoute("/about")({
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
  component: About,
});

function About() {
  const b = useBlocks("about");

  const hero = b("hero", {
    title: "About Plugged\n*Solutions LLC*",
    text: "Plugged Solutions LLC is an electrical contracting company based in Marietta, Georgia. We serve commercial and residential clients throughout Georgia. Our work ranges from smaller service calls, repairs, and installations to larger electrical upgrades, renovations, and new construction projects.",
    image: img.aboutHero,
    imageAlt: "Plugged Solutions electricians reviewing plans on a job site",
  });
  const who = b("who", {
    title: "Who *We Are*",
    text: "Plugged Solutions LLC is an electrical contracting company based in Marietta, Georgia, built on a commitment to dependable service, high-quality work, and long-term client relationships. We proudly serve commercial and residential clients throughout Georgia, providing practical electrical solutions for everyday needs as well as complex, large-scale projects.",
    image: img.aboutIntro,
    imageAlt: "Town square at golden hour",
  });
  const whatWeDo = b("whatwedo-section", {
    title: "What *We Do*",
    text: "We provide a full range of electrical services for commercial and residential clients, from routine service calls and repairs to major upgrades, renovations, and new construction.",
  });
  const cards = [
    {
      key: "whatwedo-commercial",
      defaults: {
        icon: "building" as IconName,
        title: "Commercial",
        text: "Reliable electrical solutions for businesses, property managers, and commercial facilities, including service, upgrades, and new construction.",
        link: "/services/commercial-electrical",
        image: img.aboutCommercial,
      },
    },
    {
      key: "whatwedo-residential",
      defaults: {
        icon: "house" as IconName,
        title: "Residential",
        text: "Safe, code-compliant electrical services for homeowners, including repairs, installations, system upgrades, and renovation projects.",
        link: "/services/residential-electrical",
        image: img.aboutResidential,
      },
    },
  ];
  const approach = b("approach", {
    title: "Our *Approach*",
    text: "We take a client-focused approach to every project, with an emphasis on quality, communication, safety, and reliability.",
  });
  const approachItems = [
    { icon: "badge" as IconName, title: "Quality Workmanship", text: "We deliver clean, code-compliant work that's built to last." },
    { icon: "chat" as IconName, title: "Clear Communication", text: "We keep you informed throughout the project, from planning to completion." },
    { icon: "shield" as IconName, title: "Safety-Focused", text: "We follow industry best practices and code requirements to keep people and properties safe." },
    { icon: "calendar" as IconName, title: "Reliable Service", text: "We show up, do what we say we'll do, and stand behind our work." },
  ].map((d, i) => b(`approach-${i + 1}`, d));
  const areas = b("areas", {
    title: "Areas *We Serve*",
    text: "Based in Marietta, Georgia, Plugged Solutions LLC proudly serves Marietta and communities throughout Georgia, including surrounding communities throughout Georgia.",
    image: img.aboutAreas,
    imageAlt: "Metro Atlanta from above at dusk",
  });
  const projectsSection = b("projects-section", {
    title: "Our Work *in Action*",
    text: "A look at some of our recent electrical projects for commercial and residential clients across Marietta and throughout Georgia.",
  });
  const projectItems = [
    { icon: "building" as IconName, title: "Commercial Electrical Upgrade", text: "Upgraded electrical infrastructure for a commercial facility in the Greater Atlanta area.", image: img.aboutProjCommercial },
    { icon: "bulb" as IconName, title: "LED Parking Lot Retrofit", text: "Replaced outdated lighting with high-efficiency LED fixtures, improving safety and reducing energy costs.", image: img.aboutProjLighting },
    { icon: "bolt" as IconName, title: "Standby Generator Installation", text: "Installed a standby generator for reliable backup power at a residential property in Marietta.", image: img.aboutProjGenerator },
  ].map((d, i) => b(`project-${i + 1}`, d));
  const cta = b("cta", {
    title: "Need Professional\n*Electrical Services?*",
    text: "Let's talk about your project. Our team is ready to provide a custom solution and a competitive quote.",
  });

  return (
    <>
      <Hero title={hero.title} text={hero.text} image={hero.image} alt={hero.imageAlt} />
      <div className="gold-line" />
      <IntroBand image={who.image} alt={who.imageAlt} title={who.title} text={who.text} />
      <div className="gold-line" />

      <section className="section-dark py-12 sm:py-14">
        <div className={container}>
          <Reveal className="grid gap-4 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-10">
            <h2 className="font-headline flex items-center gap-4 text-3xl sm:text-4xl">
              <span className="h-1 w-12 rounded-full bg-(image:--gradient-gold)" />
              <span>
                <Title text={whatWeDo.title} />
              </span>
            </h2>
            <p className="max-w-2xl text-sm text-foreground/90 sm:text-base">{whatWeDo.text}</p>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {cards.map((c, i) => {
              const w = b(c.key, c.defaults);
              return (
                <Reveal key={c.key} delay={i * 100}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: w.link.split("/").pop() ?? "" }}
                    className="card-gold group relative isolate flex min-h-48 flex-col justify-center p-6"
                  >
                    <img
                      src={w.image}
                      alt=""
                      loading="lazy"
                      width={900}
                      height={675}
                      className="absolute inset-y-0 right-0 -z-20 h-full w-2/3 object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 -z-10 bg-linear-to-r from-[oklch(0.14_0_0)] from-35% via-[oklch(0.14_0_0)]/80 to-transparent" />
                    <div className="flex items-center gap-4">
                      <Icon name={w.icon as IconName} className="size-12 shrink-0 text-gold transition-transform duration-300 group-hover:scale-110" />
                      <h3 className="font-display text-2xl font-bold leading-tight">
                        {w.title}
                        <br />
                        <span className="text-gold-grad">Electrical Services</span>
                      </h3>
                    </div>
                    <p className="mt-4 max-w-xs text-sm leading-snug text-foreground/95 drop-shadow-[0_1px_2px_black]">{w.text}</p>
                    <ArrowRight className="absolute bottom-4 right-4 size-5 text-gold transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <FeatureBand title={approach.title} text={approach.text} items={approachItems} />

      <div className="gold-line" />
      <section className="section-dark relative isolate overflow-hidden">
        <img
          src={areas.image}
          alt={areas.imageAlt}
          loading="lazy"
          width={1200}
          height={800}
          className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover md:w-[58%] md:clip-chevron-l"
        />
        <div className="absolute inset-0 -z-10 bg-black/75 md:hidden" />
        <Reveal className={`${container} py-12`}>
          <div className="max-w-md">
            <h2 className="font-headline flex items-center gap-3 text-3xl sm:text-4xl">
              <MapPin className="size-9 shrink-0 fill-gold text-background" />
              <span>
                <Title text={areas.title} />
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/95 sm:text-base">{areas.text}</p>
          </div>
        </Reveal>
      </section>
      <div className="gold-line" />

      <ProjectsSection title={projectsSection.title} text={projectsSection.text} items={projectItems} />

      <CtaBanner title={cta.title} text={cta.text} />
    </>
  );
}
