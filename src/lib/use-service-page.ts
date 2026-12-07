import type { CardItem, Point, ProjectItem } from "@/components/site/Sections";
import type { IconName } from "@/components/site/icons";
import { servicePages, type ServicePage } from "@/data/service-pages";
import type { ServiceSlug } from "@/data/site";
import { useCms } from "./use-cms";
import type { CmsBlock, CmsFeature, CmsProject } from "./wix-cms";

const str = (v: unknown): string | undefined => (typeof v === "string" && v.trim() !== "" ? v : undefined);
const iconOf = (v: unknown, fallback: IconName): IconName => (str(v) as IconName | undefined) ?? fallback;
const bySortOrder = <T extends { sortOrder: number }>(a: T, b: T) => a.sortOrder - b.sortOrder;

/** `{ key: value }` when the value is set, `{}` otherwise, so optional fields stay absent. */
const opt = <K extends string, V>(key: K, value: V | undefined) =>
  (value === undefined ? {} : { [key]: value }) as { [P in K]?: V };

/** Page blocks named `<prefix>-1`, `<prefix>-2`, ... in numeric order. */
function numbered(blocks: Map<string, CmsBlock> | undefined, prefix: string): CmsBlock[] {
  if (!blocks) return [];
  const start = prefix.length + 1;
  return [...blocks.entries()]
    .filter(([k]) => k.startsWith(`${prefix}-`) && /^\d+$/.test(k.slice(start)))
    .sort(([a], [b]) => Number(a.slice(start)) - Number(b.slice(start)))
    .map(([, v]) => v);
}

/**
 * The service page as the Wix CMS describes it: the service row (hero, intro, grid heading, CTA),
 * its feature cards, its projects, and the "service:<slug>" page blocks (band, process, projects heading).
 * Anything the CMS leaves empty, or cannot be reached, falls back to the built-in page in service-pages.ts.
 */
export function useServicePage(slug: ServiceSlug): ServicePage {
  const base = servicePages[slug];
  const { data } = useCms();
  const svc = data?.services.find((s) => s.slug === slug);
  if (!data || !svc) return base;

  const d = svc.data;
  const blocks = data.blocks.get(`service:${slug}`);
  const baseItemFor = (title: string) => base.grid.items.find((i) => i.title === title);

  const features: CmsFeature[] = data.features.filter((f) => f.serviceId === svc.id).sort(bySortOrder);
  const gridItems: CardItem[] = features.length
    ? features.map((f) => {
        const title = str(f.data["title"]) ?? "";
        const original = baseItemFor(title);
        const text = str(f.data["text"]);
        return {
          icon: iconOf(f.data["icon"], "bolt"),
          title,
          image: f.image ?? original?.image ?? base.hero.image,
          ...(text ? { text } : {}),
          ...(original?.bullets ? { bullets: original.bullets } : {}),
        };
      })
    : base.grid.items;

  const bandItems: Point[] = numbered(blocks, "band").map((b) => ({
    icon: iconOf(b["icon"], "shield"),
    title: str(b["title"]) ?? "",
    text: str(b["text"]) ?? "",
  }));
  const bandBlock = blocks?.get("band");

  const processSteps: Point[] = numbered(blocks, "process").map((b) => ({
    icon: iconOf(b["icon"], "check"),
    title: str(b["title"]) ?? "",
    text: str(b["text"]) ?? "",
  }));

  const projectRows: CmsProject[] = data.projects.filter((p) => p.serviceId === svc.id).sort(bySortOrder);
  const projectItems: ProjectItem[] = projectRows.map((p) => ({
    icon: iconOf(p.data["icon"], "building"),
    title: str(p.data["title"]) ?? "",
    text: str(p.data["text"]) ?? "",
    image: p.image ?? base.hero.image,
  }));
  const projectsBlock = blocks?.get("projects-section");

  const heroItalic = d["heroItalic"];
  const showBeforeAfter = d["showBeforeAfter"];
  const colsValue = projectsBlock?.["cols"];

  return {
    ...base,
    hero: {
      title: str(d["heroTitle"]) ?? base.hero.title,
      text: str(d["heroText"]) ?? base.hero.text,
      image: svc.heroImage ?? base.hero.image,
      alt: str(d["heroAlt"]) ?? base.hero.alt,
      ...opt("italic", typeof heroItalic === "boolean" ? heroItalic : base.hero.italic),
    },
    intro: {
      eyebrow: str(d["introEyebrow"]) ?? base.intro.eyebrow,
      title: str(d["introTitle"]) ?? base.intro.title,
      text: str(d["introText"]) ?? base.intro.text,
      ...opt("image", svc.introImage ?? base.intro.image),
      ...opt("alt", str(d["introAlt"]) ?? base.intro.alt),
      ...opt("cta", str(d["introButtonLabel"]) ?? base.intro.cta),
    },
    grid: {
      eyebrow: str(d["gridEyebrow"]) ?? base.grid.eyebrow,
      title: str(d["gridTitle"]) ?? base.grid.title,
      ...opt("text", str(d["gridText"]) ?? base.grid.text),
      cols: base.grid.cols,
      items: gridItems,
    },
    ...opt("beforeAfter", typeof showBeforeAfter === "boolean" ? showBeforeAfter : base.beforeAfter),
    ...(bandItems.length
      ? {
          band: {
            ...opt("eyebrow", str(bandBlock?.["eyebrow"]) ?? base.band?.eyebrow),
            title: str(bandBlock?.["title"]) ?? base.band?.title ?? "",
            items: bandItems,
            ...opt("steps", base.band?.steps),
          },
        }
      : {}),
    ...opt("process", processSteps.length ? processSteps : base.process),
    projects: {
      ...opt("eyebrow", str(projectsBlock?.["eyebrow"]) ?? base.projects.eyebrow),
      title: str(projectsBlock?.["title"]) ?? base.projects.title,
      ...opt("text", str(projectsBlock?.["text"]) ?? base.projects.text),
      items: projectItems.length ? projectItems : base.projects.items,
      ...opt("light", projectsBlock?.["variant"] ? projectsBlock["variant"] === "light" : base.projects.light),
      ...opt("cols", colsValue !== undefined ? (Number(colsValue) === 2 ? 2 : 3) : base.projects.cols),
    },
    cta: {
      title: str(d["ctaTitle"]) ?? base.cta.title,
      text: str(d["ctaText"]) ?? base.cta.text,
    },
  };
}
