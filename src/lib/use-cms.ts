import { useQuery } from "@tanstack/react-query";
import { contact, serviceLinks, type ServiceSlug } from "@/data/site";
import { loadCms, mergeBlock } from "./wix-cms";

export type ServiceLink = { slug: ServiceSlug; label: string; cardLabel: string };

/**
 * The service list for the menus and footer, from the CMS services collection (label and order
 * come from Wix). Falls back to the built-in list in src/data/site.ts until the CMS responds.
 */
export function useServiceLinks(): ServiceLink[] {
  const { data } = useCms();
  if (!data || data.services.length === 0) return serviceLinks;
  const known = new Set<string>(serviceLinks.map((s) => s.slug));
  const fromCms = data.services
    .filter((s) => known.has(s.slug))
    .map((s) => {
      const base = serviceLinks.find((l) => l.slug === s.slug);
      const card = s.data["cardLabel"];
      return {
        slug: s.slug as ServiceSlug,
        label: s.label,
        cardLabel: typeof card === "string" && card.trim() !== "" ? card : (base?.cardLabel ?? s.label),
      };
    });
  return fromCms.length ? fromCms : serviceLinks;
}

/** The site content from the Wix CMS. Refetched on each page load so dashboard edits show up. */
export function useCms() {
  return useQuery({
    queryKey: ["wix-cms"],
    queryFn: loadCms,
    staleTime: 0,
    retry: 1,
  });
}

/**
 * Returns a function that merges one block of a page over its built-in default.
 * Until the CMS responds (or if it is unreachable), the defaults are shown.
 */
export function useBlocks(page: string) {
  const { data } = useCms();
  return <T extends object>(key: string, defaults: T): T => mergeBlock(data?.blocks.get(page)?.get(key), defaults);
}

export type ContactInfo = Record<keyof typeof contact, string>;

/** Business contact details from the Wix site_info collection, falling back to src/data/site.ts. */
export function useContact(): ContactInfo {
  const { data } = useCms();
  const info = data?.siteInfo ?? {};
  const keys = Object.keys(contact) as (keyof typeof contact)[];
  return Object.fromEntries(keys.map((k) => [k, info[k] ?? contact[k]])) as ContactInfo;
}

/** The Wix form that receives quote requests (site_info key quoteFormId), or undefined if not set. */
export function useQuoteFormId(): string | undefined {
  const { data } = useCms();
  return data?.siteInfo["quoteFormId"];
}
