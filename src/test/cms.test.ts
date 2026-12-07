import { describe, expect, it } from "vitest";
import { overlayPages, type CmsBlock } from "@/lib/wix-cms";

describe("pages collection", () => {
  it("overrides the hero, section and CTA blocks of the page and keeps other block fields", () => {
    const blocks = new Map<string, Map<string, CmsBlock>>([
      ["home", new Map<string, CmsBlock>([["hero", { title: "Old title", text: "Old text", imageUrl: "hero.webp" }]])],
    ]);
    const meta = overlayPages(blocks, [
      {
        id: "1",
        data: {
          pageKey: "home",
          heroTitle: "New title",
          heroText: "",
          sectionTitle: "Services title",
          ctaTitle: "CTA title",
          title: "Home | Site",
          metaDescription: "Description",
        },
      },
    ]);

    const home = blocks.get("home")!;
    expect(home.get("hero")).toEqual({ title: "New title", text: "Old text", imageUrl: "hero.webp" });
    expect(home.get("services-section")?.["title"]).toBe("Services title");
    expect(home.get("cta")?.["title"]).toBe("CTA title");
    expect(meta["home"]).toEqual({ title: "Home | Site", description: "Description" });
  });
});
