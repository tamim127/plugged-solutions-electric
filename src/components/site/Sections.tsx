import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, ChevronsRight, Zap } from "lucide-react";
import type { ReactNode } from "react";
import { img } from "@/data/images";
import type { ServiceSlug } from "@/data/site";
import { cn } from "@/lib/utils";
import { CallButton, QuoteButton } from "./Buttons";
import { Icon, type IconName } from "./icons";
import { Reveal } from "./Reveal";
import { Title } from "./Title";

export const container = "mx-auto w-full max-w-[1600px] px-4 sm:px-6";

/* ---------- Hero ---------- */
export function Hero({
  title,
  text,
  image,
  alt,
  service,
  italicText = false,
}: {
  title: string;
  text: string;
  image: string;
  alt: string;
  service?: ServiceSlug;
  italicText?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-black">
      <img
        src={image}
        alt={alt}
        fetchPriority="high"
        width={1600}
        height={900}
        className="animate-slow-zoom absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-right md:w-[70%]"
      />
      <div className="absolute inset-0 -z-10 bg-black/70 md:hidden" />
      <div
        className="absolute inset-0 -z-10 hidden md:block"
        style={{
          background:
            "linear-gradient(90deg, var(--background) 0%, var(--background) 30%, color-mix(in oklab, var(--background) 82%, transparent) 42%, transparent 66%)",
        }}
      />
      <div className={cn(container, "py-12 sm:py-16 lg:py-20")}>
        <div className="max-w-2xl">
          <h1 className="font-headline animate-hero-in text-[2.5rem] text-foreground drop-shadow-[0_3px_6px_black] sm:text-6xl lg:text-[4rem]">
            <Title text={title} />
          </h1>
          <p
            className={cn(
              "animate-hero-in mt-5 max-w-md text-base leading-snug text-foreground drop-shadow-[0_2px_4px_black] sm:text-lg",
              italicText && "font-display text-lg italic sm:text-xl",
            )}
            style={{ animationDelay: "120ms" }}
          >
            {text}
          </p>
          <div className="animate-hero-in mt-7 flex flex-wrap gap-4" style={{ animationDelay: "240ms" }}>
            <QuoteButton {...(service ? { service } : {})} />
            <CallButton />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Strip under the hero ---------- */
type StripItem = { icon: IconName; label: string; to: "/contact" | "/about" } | { icon: IconName; label: string; slug: ServiceSlug };

const defaultStrip: StripItem[] = [
  { icon: "building", label: "Commercial Electrical", slug: "commercial-electrical" },
  { icon: "house", label: "Residential Electrical", slug: "residential-electrical" },
  { icon: "pin", label: "Serving All of Georgia", to: "/contact" },
];

export function FeatureStrip({ items = defaultStrip }: { items?: StripItem[] }) {
  const cls =
    "group flex items-center justify-center gap-3 px-4 py-4 font-display text-base font-semibold text-foreground sm:py-5 lg:text-lg";
  return (
    <div className="relative">
      <div className="gold-line" />
      <div className="section-dark relative overflow-hidden">
        <span aria-hidden className="absolute -left-10 top-0 h-full w-24 -skew-x-[28deg] bg-(image:--gradient-gold) opacity-90 max-sm:hidden" />
        <span aria-hidden className="absolute -right-10 top-0 h-full w-24 -skew-x-[28deg] bg-(image:--gradient-gold) opacity-90 max-sm:hidden" />
        <ul className={cn(container, "grid sm:grid-cols-3 sm:px-20")}>
          {items.map((it, i) => {
            const inner = (
              <>
                <Icon name={it.icon} className="size-8 shrink-0 text-gold transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" />
                <span className="relative pb-1">
                  {it.label}
                  <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 w-10 rounded-full bg-gold transition-all duration-300 group-hover:w-full group-hover:shadow-[0_0_10px_var(--gold)]" />
                </span>
              </>
            );
            return (
              <li key={it.label} className={cn(i > 0 && "border-gold/50 max-sm:border-t sm:border-l")}>
                {"slug" in it ? (
                  <Link to="/services/$slug" params={{ slug: it.slug }} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <Link to={it.to} className={cls}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="gold-line" />
    </div>
  );
}

/* ---------- Small label above headings ---------- */
export function Eyebrow({ children, tone = "dark", center = false }: { children: ReactNode; tone?: "dark" | "light"; center?: boolean }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-display text-[0.7rem] font-bold uppercase tracking-[0.2em] sm:text-xs",
        tone === "dark" ? "text-foreground" : "text-ink",
        center && "justify-center",
      )}
    >
      <span className="h-1 w-9 rounded-full bg-(image:--gradient-gold)" />
      {children}
      {center && <span className="h-1 w-9 rounded-full bg-(image:--gradient-gold)" />}
    </p>
  );
}

/* ---------- Light band with an arrow-shaped photo ---------- */
export function IntroBand({
  eyebrow,
  title,
  text,
  image = img.atlantaSkyline,
  alt = "Atlanta skyline at sunset",
  children,
  imageSide = "left",
  as = "h2",
}: {
  eyebrow?: string;
  title: string;
  text: string;
  image?: string;
  alt?: string;
  children?: ReactNode;
  imageSide?: "left" | "right";
  as?: "h2" | "h1";
}) {
  const H = as;
  const left = imageSide === "left";
  return (
    <section className="section-light relative overflow-hidden">
      <div className={cn("grid md:grid-cols-[42%_1fr]", !left && "md:grid-cols-[1fr_38%]")}>
        <div className={cn("group relative h-56 overflow-hidden sm:h-72 md:h-auto md:min-h-[17rem]", !left && "md:order-2")}>
          <div className={cn("absolute inset-0 bg-(image:--gradient-gold)", left ? "md:clip-chevron-r" : "md:clip-chevron-l")} />
          <div
            className={cn(
              "absolute inset-0 overflow-hidden",
              left ? "md:right-3.5 md:clip-chevron-r" : "md:left-3.5 md:clip-chevron-l",
            )}
          >
            <img
              src={image}
              alt={alt}
              loading="lazy"
              width={1200}
              height={800}
              className="size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
            />
          </div>
        </div>
        <div className="relative flex items-center px-5 py-10 sm:px-8 md:py-12 lg:px-12">
          <Zap aria-hidden className="pointer-events-none absolute right-6 top-1/2 size-40 -translate-y-1/2 fill-ink/5 text-transparent max-md:hidden" />
          <Reveal className="relative max-w-2xl">
            {eyebrow && <Eyebrow tone="light">{eyebrow}</Eyebrow>}
            <H className="font-headline mt-2 text-3xl text-ink sm:text-4xl">
              <Title text={title} tone="light" />
            </H>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted sm:text-base">{text}</p>
            {children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Centered heading for dark sections ---------- */
export function SectionTitle({ eyebrow, title, text, id }: { eyebrow?: string; title: string; text?: string; id?: string }) {
  return (
    <Reveal className="mx-auto max-w-4xl text-center">
      {eyebrow && <Eyebrow center>{eyebrow}</Eyebrow>}
      <h2 id={id} className="font-headline mt-2 text-3xl text-foreground sm:text-4xl lg:text-[2.75rem]">
        <Title text={title} />
      </h2>
      {text && <p className="mx-auto mt-3 max-w-3xl text-sm text-foreground/90 sm:text-base">{text}</p>}
    </Reveal>
  );
}

/* ---------- Gold-framed photo card ---------- */
export type CardItem = { icon: IconName; title: string; text?: string; image: string; bullets?: string[] };

export function ImageCard({
  item,
  to,
  delay = 0,
  compact = false,
}: {
  item: CardItem;
  to: { slug: ServiceSlug } | { quote: ServiceSlug };
  delay?: number;
  compact?: boolean;
}) {
  const body = (
    <>
      <div className={cn("relative overflow-hidden", compact ? "aspect-[4/3]" : "aspect-[16/11]")}>
        <img
          src={item.image}
          alt=""
          loading="lazy"
          width={900}
          height={675}
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[oklch(0.13_0_0)] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gold/0 mix-blend-overlay transition-colors duration-500 group-hover:bg-gold/25" />
      </div>
      <div className="relative -mt-8 flex flex-1 flex-col px-4 pb-4">
        <div className={cn("flex gap-2.5", compact ? "flex-col items-start" : "items-end")}>
          <Icon name={item.icon} className={cn(compact ? "size-7" : "size-9", "shrink-0 text-gold drop-shadow-[0_0_6px_black] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110")} />
          <h3 className={cn("font-display font-bold leading-tight text-foreground drop-shadow-[0_2px_3px_black]", compact ? "text-[0.95rem] sm:text-base" : "text-lg")}>{item.title}</h3>
        </div>
        {item.text && <p className="mt-2.5 text-sm leading-snug text-foreground/90">{item.text}</p>}
        {item.bullets && (
          <ul className="mt-2.5 space-y-1.5 text-sm text-foreground/90">
            {item.bullets.map((b) => (
              <li key={b} className="flex gap-2">
                <Icon name="check" className="mt-0.5 size-4 shrink-0 text-gold" />
                {b}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex justify-end pt-2">
          <ArrowRight className="size-5 text-gold transition-transform duration-300 group-hover:translate-x-1.5" />
        </div>
      </div>
    </>
  );
  const cls = "card-gold group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-gold-light";
  return (
    <Reveal delay={delay} className="h-full">
      {"slug" in to ? (
        <Link to="/services/$slug" params={{ slug: to.slug }} className={cls} aria-label={item.title}>
          {body}
        </Link>
      ) : (
        <Link to="/contact" search={{ service: to.quote }} className={cls} aria-label={`${item.title}: request a quote`}>
          {body}
        </Link>
      )}
    </Reveal>
  );
}

/* ---------- Project card ---------- */
export type ProjectItem = { icon: IconName; title: string; text: string; image: string };

export function ProjectCard({ item, delay = 0 }: { item: ProjectItem; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <Link to="/projects" aria-label={`${item.title}: view projects`} className="card-gold group flex h-full flex-col">
        <div className="relative aspect-[16/9] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            width={900}
            height={675}
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[oklch(0.15_0_0)] to-transparent" />
        </div>
        <div className="flex flex-1 items-start gap-3 px-4 py-4">
          <Icon name={item.icon} className="mt-0.5 size-8 shrink-0 text-gold transition-transform duration-300 group-hover:scale-110" />
          <div className="min-w-0">
            <h3 className="font-display text-lg font-bold leading-tight text-foreground transition-colors group-hover:text-gold">{item.title}</h3>
            <p className="mt-1 text-sm leading-snug text-foreground/85">{item.text}</p>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

/* ---------- Projects section (dark or light) ---------- */
export function ProjectsSection({
  eyebrow,
  title,
  text,
  items,
  light = false,
  cols = 3,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  items: ProjectItem[];
  light?: boolean;
  cols?: 2 | 3;
}) {
  return (
    <section className={cn(light ? "section-light" : "section-dark", "py-12 sm:py-14")}>
      <div className={container}>
        <Reveal className="grid gap-4 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-end lg:gap-10">
          <div>
            {eyebrow && <Eyebrow tone={light ? "light" : "dark"}>{eyebrow}</Eyebrow>}
            <h2 className={cn("font-headline mt-2 text-3xl sm:text-4xl", light ? "text-ink" : "text-foreground")}>
              <Title text={title} tone={light ? "light" : "dark"} />
            </h2>
          </div>
          <p className={cn("max-w-xl text-sm sm:text-[0.95rem]", light ? "text-ink-muted" : "text-foreground/90")}>{text}</p>
          <Link to="/projects" className="btn-outline-gold group w-fit px-4 py-2 text-sm">
            View All Projects
            <ChevronsRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={3} />
          </Link>
        </Reveal>
        <div className={cn("mt-7 grid gap-5 sm:grid-cols-2", cols === 3 && "lg:grid-cols-3")}>
          {items.map((p, i) => (
            <ProjectCard key={p.title} item={p} delay={i * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Light band: heading on the left, points on the right ---------- */
export type Point = { icon: IconName; title: string; text: string };

export function FeatureBand({
  eyebrow,
  title,
  text,
  items,
  steps = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  items: Point[];
  steps?: boolean;
}) {
  return (
    <section className="section-light py-10 sm:py-12">
      <div className={cn(container, "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:items-center")}>
        <Reveal>
          {eyebrow && <Eyebrow tone="light">{eyebrow}</Eyebrow>}
          <h2 className="font-headline mt-2 text-3xl text-ink sm:text-4xl">
            <Title text={title} tone="light" />
          </h2>
          {text && <p className="mt-3 text-sm text-ink-muted sm:text-[0.95rem]">{text}</p>}
        </Reveal>
        <ul className={cn("grid gap-x-0 gap-y-6 sm:grid-cols-2", items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
          {items.map((p, i) => (
            <li key={p.title} className="relative sm:border-l sm:border-ink/20 sm:px-5">
              <Reveal delay={i * 90} className="group">
                <Icon name={p.icon} className="size-9 text-gold-deep transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" />
                <h3 className="mt-2 font-display text-lg font-bold leading-tight text-ink">
                  {steps ? `${i + 1}. ` : ""}
                  {p.title}
                </h3>
                <p className="mt-1.5 text-sm leading-snug text-ink-muted">{p.text}</p>
              </Reveal>
              {steps && i < items.length - 1 && (
                <ChevronRight aria-hidden className="absolute -right-3 top-8 size-6 text-gold-deep max-lg:hidden" strokeWidth={3} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Dark "Our Process" row ---------- */
export function ProcessRow({ steps }: { steps: Point[] }) {
  return (
    <section className="section-dark py-10 sm:py-12">
      <div className={container}>
        <SectionTitle eyebrow="A simple, reliable process" title="Our *Process*" />
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal delay={i * 100} className="group flex items-start gap-4">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border-2 border-gold text-gold shadow-(--shadow-gold) transition-all duration-300 group-hover:bg-gold group-hover:text-ink">
                  <Icon name={s.icon} className="size-7" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {i + 1}. {s.title}
                  </h3>
                  <p className="mt-1 text-sm leading-snug text-foreground/85">{s.text}</p>
                </div>
              </Reveal>
              {i < steps.length - 1 && (
                <ChevronsRight aria-hidden className="absolute -right-4 top-3.5 size-6 text-gold max-lg:hidden" strokeWidth={3} />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export const defaultProcess: Point[] = [
  { icon: "chat", title: "Consult", text: "Discuss your project goals, needs, and timeline." },
  { icon: "clipboard", title: "Plan", text: "Provide a clear scope, solution, and estimate." },
  { icon: "hardhat", title: "Execute", text: "Perform professional, code-compliant electrical work." },
  { icon: "check", title: "Deliver", text: "Complete, test, and turn over a reliable system ready for use." },
];

/* ---------- Call-to-action banner above the footer ---------- */
export function CtaBanner({ title, text, service }: { title: string; text: string; service?: ServiceSlug }) {
  return (
    <section className="relative">
      <div className="gold-line" />
      <div className="relative isolate overflow-hidden bg-black">
        <img
          src={img.ctaCables}
          alt=""
          loading="lazy"
          width={1600}
          height={900}
          className="absolute inset-y-0 left-0 -z-10 h-full w-2/3 object-cover object-left opacity-90 sm:w-1/2 lg:w-[38%]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/30 via-black/85 to-black max-lg:bg-black/75" />
        <svg aria-hidden viewBox="0 0 60 200" className="animate-glow-pulse absolute right-2 top-0 -z-10 h-full w-12 text-gold drop-shadow-[0_0_8px_var(--gold)] max-sm:hidden">
          <path d="M40 0 L22 52 L38 60 L14 118 L32 126 L18 200" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
        <Reveal className={cn(container, "flex flex-col gap-6 py-9 lg:flex-row lg:items-center lg:justify-between lg:pl-48 xl:pl-56")}>
          <div className="max-w-2xl">
            <h2 className="font-headline text-3xl text-foreground drop-shadow-[0_2px_4px_black] sm:text-4xl">
              <Title text={title} />
            </h2>
            <p className="mt-2 text-sm text-foreground/90 sm:text-base">{text}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-4 lg:pr-10">
            <QuoteButton {...(service ? { service } : {})} />
            <CallButton />
          </div>
        </Reveal>
      </div>
      <div className="gold-line" />
    </section>
  );
}
