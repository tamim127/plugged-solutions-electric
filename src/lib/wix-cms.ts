// Reads the site's content from the Wix CMS in the browser, as an anonymous visitor.
// Every page load fetches the latest rows, so a change made in the Wix dashboard shows on the
// next load. If the CMS cannot be reached, the pages keep their built-in defaults.
import { createClient, OAuthStrategy } from "@wix/sdk";

// Headless client id of the site (its published site-script tag).
const WIX_CLIENT_ID = "f8aa13d6-976c-4868-9a78-0d51356f002c";

type Data = Record<string, unknown>;
type Row = { id: string; data: Data };

const client = createClient({ auth: OAuthStrategy({ clientId: WIX_CLIENT_ID }) });

/** The visitor's Wix client. Used for CMS reads and for form submissions. */
export const wixClient = client;

async function queryCollection(dataCollectionId: string): Promise<Row[]> {
  const res = await client.fetchWithAuth("https://www.wixapis.com/wix-data/v2/items/query", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dataCollectionId, query: { paging: { limit: 500 } } }),
  });
  if (!res.ok) throw new Error(`CMS ${dataCollectionId}: ${res.status}`);
  const json = (await res.json()) as { dataItems?: { id: string; data: Data }[] };
  return (json.dataItems ?? []).map((r) => ({ id: r.id, data: r.data }));
}

function str(v: unknown): string | undefined {
  return typeof v === "string" && v.trim() !== "" ? v : undefined;
}

function imageUrl(v: unknown): string | undefined {
  if (typeof v === "string") return v || undefined;
  if (v && typeof v === "object" && "url" in v && typeof (v as { url: unknown }).url === "string") {
    return (v as { url: string }).url;
  }
  return undefined;
}

function num(v: unknown): number {
  return typeof v === "number" ? v : Number(v) || 0;
}

const bySort = <T extends { sortOrder: number }>(a: T, b: T) => a.sortOrder - b.sortOrder;

export type CmsBlock = Data & { imageUrl?: string };

export type CmsService = {
  id: string;
  slug: string;
  label: string;
  sortOrder: number;
  data: Data;
  heroImage?: string;
  introImage?: string;
};

export type CmsFeature = { sortOrder: number; serviceId: string; data: Data; image?: string };
export type CmsProject = { sortOrder: number; serviceId: string; data: Data; image?: string };

export type Cms = {
  blocks: Map<string, Map<string, CmsBlock>>;
  services: CmsService[];
  features: CmsFeature[];
  projects: CmsProject[];
  /** Business details from the site_info collection, keyed by name (phone, email, addressLine1, quoteFormId, ...). */
  siteInfo: Record<string, string>;
  /** Browser title and meta description per page, from the pages collection (keyed by pageKey). */
  pageMeta: Record<string, { title?: string; description?: string }>;
};

/**
 * The pages collection holds the main texts of the four top-level pages (home, about, projects,
 * contact). Its fields override the matching page_blocks rows, so editing a page there shows live.
 */
const PAGE_SECTION_BLOCK: Record<string, string> = {
  home: "services-section",
  about: "who",
  projects: "intro",
  contact: "feature-section",
};

export function overlayPages(blocks: Map<string, Map<string, CmsBlock>>, pageRows: Row[]): Cms["pageMeta"] {
  const meta: Cms["pageMeta"] = {};
  const put = (page: string, key: string, fields: Record<string, unknown>) => {
    const set: Data = {};
    for (const [k, v] of Object.entries(fields)) {
      const s = str(v);
      if (s) set[k] = s;
    }
    if (Object.keys(set).length === 0) return;
    if (!blocks.has(page)) blocks.set(page, new Map());
    const pageBlocks = blocks.get(page)!;
    pageBlocks.set(key, { ...(pageBlocks.get(key) ?? {}), ...set });
  };
  for (const r of pageRows) {
    const d = r.data;
    const page = str(d["pageKey"]);
    if (!page) continue;
    put(page, "hero", { title: d["heroTitle"], text: d["heroText"] });
    put(page, "cta", { title: d["ctaTitle"], text: d["ctaText"] });
    const section = PAGE_SECTION_BLOCK[page];
    if (section) put(page, section, { title: d["sectionTitle"], text: d["sectionText"] });
    const title = str(d["title"]);
    const description = str(d["metaDescription"]);
    meta[page] = { ...(title ? { title } : {}), ...(description ? { description } : {}) };
  }
  return meta;
}

/** One collection failing must not blank the whole site: it falls back to no rows (built-in defaults). */
const safeQuery = (id: string): Promise<Row[]> =>
  queryCollection(id).catch((err: unknown) => {
    console.error(err);
    return [];
  });

export async function loadCms(): Promise<Cms> {
  const [media, blockRows, serviceRows, featureRows, projectRows, infoRows, pageRows] = await Promise.all([
    safeQuery("site_media"),
    safeQuery("page_blocks"),
    safeQuery("services"),
    safeQuery("service_features"),
    safeQuery("projects"),
    safeQuery("site_info"),
    safeQuery("pages"),
  ]);

  const siteInfo: Record<string, string> = {};
  for (const r of infoRows) {
    const key = str(r.data["key"]);
    const value = str(r.data["value"]);
    if (key && value) siteInfo[key] = value;
  }

  const mediaUrl = new Map<string, string>();
  for (const m of media) {
    const url = imageUrl(m.data["image"]);
    if (url) mediaUrl.set(m.id, url);
  }
  const refUrl = (v: unknown) => (typeof v === "string" ? mediaUrl.get(v) : undefined);

  const blocks = new Map<string, Map<string, CmsBlock>>();
  for (const r of blockRows) {
    const page = str(r.data["page"]);
    const key = str(r.data["blockKey"]);
    if (!page || !key) continue;
    const ref = refUrl(r.data["image"]);
    const block: CmsBlock = { ...r.data, ...(ref ? { imageUrl: ref } : {}) };
    if (!blocks.has(page)) blocks.set(page, new Map());
    blocks.get(page)!.set(key, block);
  }

  const services: CmsService[] = serviceRows
    .map((r) => {
      const slug = str(r.data["slug"]) ?? "";
      const heroRef = refUrl(r.data["heroImage"]);
      const introRef = refUrl(r.data["introImage"]);
      return {
        id: r.id,
        slug,
        label: str(r.data["label"]) ?? slug,
        sortOrder: num(r.data["sortOrder"]),
        data: r.data,
        ...(heroRef ? { heroImage: heroRef } : {}),
        ...(introRef ? { introImage: introRef } : {}),
      };
    })
    .filter((s) => s.slug)
    .sort(bySort);

  const features: CmsFeature[] = featureRows.map((r) => {
    const ref = refUrl(r.data["image"]);
    return {
      sortOrder: num(r.data["sortOrder"]),
      serviceId: String(r.data["service"] ?? ""),
      data: r.data,
      ...(ref ? { image: ref } : {}),
    };
  });

  const projects: CmsProject[] = projectRows.map((r) => {
    const ref = refUrl(r.data["image"]);
    return {
      sortOrder: num(r.data["sortOrder"]),
      serviceId: String(r.data["service"] ?? ""),
      data: r.data,
      ...(ref ? { image: ref } : {}),
    };
  });

  const pageMeta = overlayPages(blocks, pageRows);

  return { blocks, services, features, projects, siteInfo, pageMeta };
}

/**
 * Merges a CMS block over its built-in defaults. Empty CMS fields fall back to the default,
 * and `image` comes from the CMS picture when one is set.
 */
export function mergeBlock<T extends object>(row: CmsBlock | undefined, defaults: T): T {
  if (!row) return defaults;
  const out = { ...defaults } as unknown as Data;
  for (const key of Object.keys(defaults)) {
    if (key === "image") {
      if (row.imageUrl) out["image"] = row.imageUrl;
      continue;
    }
    const v = row[key];
    if (v === undefined || v === null || v === "") continue;
    out[key] = v;
  }
  return out as unknown as T;
}

export const serviceIdFor = (services: CmsService[], slug: string) => services.find((s) => s.slug === slug)?.id;
