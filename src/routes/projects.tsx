import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { QuoteButton } from "@/components/site/Buttons";
import { Icon, type IconName } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { container, CtaBanner, Eyebrow, FeatureStrip, Hero, IntroBand } from "@/components/site/Sections";
import { Title } from "@/components/site/Title";
import { img } from "@/data/images";
import { projectFilters, projects, type Project, type ProjectCategory } from "@/data/projects";
import { useBlocks, useCms } from "@/lib/use-cms";
import { cn } from "@/lib/utils";

const title = "Projects | Plugged Solutions LLC";
const description =
  "Real electrical work completed for commercial and residential clients in Marietta and throughout Georgia.";

type Filter = "all" | ProjectCategory;
const filterKeys: readonly string[] = projectFilters.map((f) => f.key);

export const Route = createFileRoute("/projects")({
  validateSearch: (search: Record<string, unknown>): { category?: Filter } => {
    const raw = search["category"];
    return typeof raw === "string" && filterKeys.includes(raw) && raw !== "all" ? { category: raw as Filter } : {};
  },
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
  component: Projects,
});

type Portfolio = { icon: IconName; title: string; text: string; categories: string; link: string; image: string };

const PORTFOLIO_PREFIX = "portfolio-";

/** Built-in defaults for one portfolio card, taken from the static project list. */
function portfolioDefaults(p: Project): Portfolio {
  return {
    icon: p.icon,
    title: p.title,
    text: p.text,
    categories: p.categories.join(","),
    link: `/services/${p.service}`,
    image: p.image,
  };
}

function Projects() {
  const { category } = Route.useSearch();
  const active: Filter = category ?? "all";
  const b = useBlocks("projects");
  const { data } = useCms();

  const hero = b("hero", {
    title: "Our *Projects*",
    text: "Real electrical work completed for commercial and residential clients in Marietta and throughout Georgia.",
    image: img.projectsHero,
    imageAlt: "Electrician installing high bay lighting in a commercial building",
  });
  const intro = b("intro", {
    eyebrow: "Project Portfolio",
    title: "Explore Our *Electrical Projects*",
    text: "A selection of recent commercial and residential electrical projects, from system upgrades to lighting, backup power, EV charging, and low-voltage solutions.",
    image: img.projectsIntro,
    imageAlt: "Midtown Atlanta skyline at night",
  });

  // Portfolio cards: the built-in list, plus any extra "portfolio-N" rows added in the CMS.
  const pBlocks = data?.blocks.get("projects");
  const extraKeys = pBlocks
    ? [...pBlocks.keys()]
        .filter((k) => k.startsWith(PORTFOLIO_PREFIX) && Number(k.slice(PORTFOLIO_PREFIX.length)) > projects.length)
        .sort((x, y) => Number(x.slice(PORTFOLIO_PREFIX.length)) - Number(y.slice(PORTFOLIO_PREFIX.length)))
    : [];
  const portfolio: Portfolio[] = [
    ...projects.map((p, i) => b(`${PORTFOLIO_PREFIX}${i + 1}`, portfolioDefaults(p))),
    ...extraKeys.map((k) =>
      b(k, { icon: "building" as IconName, title: "", text: "", categories: "", link: "/services/commercial-electrical", image: img.projFeatured }),
    ),
  ].filter((item) => item.title !== "");

  const featured = b("featured", {
    eyebrow: "Featured Project",
    title: "Commercial Electrical Upgrade *– Marietta, GA*",
    text: "A comprehensive electrical upgrade for a commercial facility in Marietta, designed to improve safety, increase capacity, and support the client's growing operational needs.",
    image: img.projFeatured,
    imageAlt: "Finished commercial electrical room",
  });
  const featuredPoints = [
    "Replaced and upgraded main and distribution panels",
    "Increased electrical capacity for current and future demands",
    "Brought the system up to current NEC code requirements",
    "Minimized downtime with a phased installation",
  ].map((text, i) => b(`featured-point-${i + 1}`, { text }).text);
  const featuredStats = [
    { icon: "bolt", value: "400A", label: "New Service Capacity" },
    { icon: "bars", value: "50%", label: "More Electrical Capacity" },
    { icon: "calendar", value: "3 Days", label: "Project Completion" },
    { icon: "shield", value: "Code Compliant", label: "NEC & Local Requirements" },
  ].map((s, i) => {
    const v = b(`featured-stat-${i + 1}`, { icon: s.icon as IconName, title: s.value, text: s.label });
    return { icon: v.icon, value: v.title, label: v.text };
  });
  const cta = b("cta", {
    title: "Have a *Similar Project?*",
    text: "Let's talk about your electrical needs. Our team delivers safe, reliable, and code-compliant solutions for commercial and residential projects.",
  });

  const filterOf = (item: Portfolio) => item.categories.split(",").map((c) => c.trim());
  const shown = active === "all" ? portfolio : portfolio.filter((item) => filterOf(item).includes(active));

  return (
    <>
      <Hero title={hero.title} text={hero.text} image={hero.image} alt={hero.imageAlt} />
      <FeatureStrip />
      <IntroBand
        imageSide="right"
        image={intro.image}
        alt={intro.imageAlt}
        eyebrow={intro.eyebrow}
        title={intro.title}
        text={intro.text}
      >
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2.5">
          {projectFilters.map((f) => {
            const on = f.key === active;
            return (
              <Link
                key={f.key}
                to="/projects"
                search={f.key === "all" ? {} : { category: f.key }}
                resetScroll={false}
                aria-pressed={on}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 font-display text-sm font-bold transition-all duration-200 hover:-translate-y-0.5",
                  on
                    ? "border-gold-light bg-(image:--gradient-gold) text-ink shadow-(--shadow-gold)"
                    : "border-gold-deep bg-white text-ink hover:bg-gold/20",
                )}
              >
                {f.icon && <Icon name={f.icon} className="size-4 text-gold-deep" />}
                {f.label}
              </Link>
            );
          })}
        </div>
      </IntroBand>
      <div className="gold-line" />

      <section className="section-dark py-12 sm:py-14" aria-label="Projects">
        <div className={cn(container, "grid gap-5 sm:grid-cols-2 lg:grid-cols-3")}>
          {shown.map((p, i) => (
            <Reveal key={`${p.title}-${i}`} delay={i * 80} className="h-full">
              <article className="card-gold group flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    width={900}
                    height={675}
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[oklch(0.14_0_0)] to-transparent" />
                </div>
                <div className="relative -mt-9 flex flex-1 flex-col px-4 pb-4">
                  <div className="flex items-center gap-3">
                    <Icon name={p.icon} className="size-9 shrink-0 text-gold" />
                    <h2 className="font-display text-xl font-bold leading-tight drop-shadow-[0_2px_3px_black]">{p.title}</h2>
                  </div>
                  <div className="mt-3 flex flex-1 items-end gap-3">
                    <p className="flex-1 text-sm leading-snug text-foreground/90">{p.text}</p>
                    <Link
                      to="/services/$slug"
                      params={{ slug: p.link.split("/").pop() ?? "" }}
                      aria-label={`${p.title}: view this service`}
                      className="flex size-9 shrink-0 items-center justify-center rounded-lg border-2 border-gold text-gold transition-all duration-300 hover:bg-gold hover:text-ink hover:shadow-(--shadow-gold) group-hover:translate-x-1"
                    >
                      <ChevronRight className="size-5" strokeWidth={3} />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-light py-12 sm:py-14">
        <div className={container}>
          <Reveal>
            <Eyebrow tone="light">{featured.eyebrow}</Eyebrow>
            <h2 className="font-headline mt-2 text-3xl text-ink sm:text-4xl">
              <Title text={featured.title} tone="light" />
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-center">
            <Reveal className="group overflow-hidden rounded-xl border-2 border-gold-deep shadow-xl">
              <img
                src={featured.image}
                alt={featured.imageAlt}
                loading="lazy"
                width={900}
                height={675}
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </Reveal>
            <Reveal delay={120}>
              <p className="text-ink-muted">{featured.text}</p>
              <ul className="mt-4 space-y-2.5">
                {featuredPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-ink sm:text-[0.95rem]">
                    <Icon name="check" className="mt-0.5 size-5 shrink-0 text-gold-deep" />
                    {pt}
                  </li>
                ))}
              </ul>
              <dl className="mt-6 grid grid-cols-2 gap-y-4 border-t-2 border-gold-deep/70 pt-5 sm:grid-cols-4">
                {featuredStats.map((s) => (
                  <div key={s.label} className="group px-3 sm:border-l sm:border-ink/20 sm:first:border-l-0 sm:first:pl-0">
                    <dd className="flex items-center gap-2 font-display text-lg font-extrabold leading-tight text-ink">
                      <Icon name={s.icon as IconName} className="size-6 shrink-0 text-gold-deep transition-transform duration-300 group-hover:scale-125" />
                      {s.value}
                    </dd>
                    <dt className="mt-1 text-xs text-ink-muted">{s.label}</dt>
                  </div>
                ))}
              </dl>
              <QuoteButton className="mt-6" service="commercial-electrical" />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner title={cta.title} text={cta.text} />
    </>
  );
}
