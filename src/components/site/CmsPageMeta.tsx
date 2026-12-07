import { useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { useCms } from "@/lib/use-cms";

// Top-level routes and their row (pageKey) in the Wix pages collection.
const PAGE_KEY: Record<string, string> = { "/": "home", "/about": "about", "/projects": "projects", "/contact": "contact" };

/**
 * Applies the browser title and meta description set in the Wix pages collection, over the
 * built-in values in each route's head(). Renders nothing.
 */
export function CmsPageMeta() {
  const { pathname } = useLocation();
  const { data } = useCms();
  const key = PAGE_KEY[pathname];
  const meta = key ? data?.pageMeta[key] : undefined;

  useEffect(() => {
    if (!meta) return;
    if (meta.title) document.title = meta.title;
    if (meta.description) {
      document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    }
  }, [meta]);

  return null;
}
