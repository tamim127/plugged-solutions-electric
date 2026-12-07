import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { QuoteButton } from "@/components/site/Buttons";
import {
  container, CtaBanner, FeatureBand, FeatureStrip, Hero, ImageCard, IntroBand, ProcessRow, ProjectsSection, SectionTitle,
} from "@/components/site/Sections";
import { isServiceSlug, servicePages } from "@/data/service-pages";
import { useServicePage } from "@/lib/use-service-page";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    if (!isServiceSlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const page = loaderData ? servicePages[loaderData.slug] : undefined;
    if (!page) {
      return { meta: [{ title: "Service not found | Plugged Solutions LLC" }, { name: "robots", content: "noindex" }] };
    }
    return {
      meta: [
        { title: page.metaTitle },
        { name: "description", content: page.metaDescription },
        { property: "og:title", content: page.metaTitle },
        { property: "og:description", content: page.metaDescription },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ServicePage,
  notFoundComponent: ServiceNotFound,
  errorComponent: ServiceError,
});

function ServiceNotFound() {
  return (
    <div className="section-dark px-4 py-24 text-center">
      <h1 className="font-headline text-4xl">Service not found</h1>
      <p className="mt-3 text-foreground/85">We couldn't find that service page.</p>
      <Link to="/" className="btn-gold mt-6">
        Back to Home
      </Link>
    </div>
  );
}

function ServiceError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="section-dark px-4 py-24 text-center">
      <h1 className="font-headline text-4xl">This page didn't load</h1>
      <Link to="/" className="btn-gold mt-6">
        Back to Home
      </Link>
    </div>
  );
}

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const page = useServicePage(slug);
  const { grid } = page;
  const sevenUp = grid.items.length === 7;

  return (
    <>
      <Hero title={page.hero.title} text={page.hero.text} image={page.hero.image} alt={page.hero.alt} service={slug} italicText={page.hero.italic ?? false} />
      {page.stripLead ? (
        <FeatureStrip
          items={[
            { ...page.stripLead, slug },
            { icon: "building", label: "Commercial Electrical", slug: "commercial-electrical" },
            { icon: "pin", label: "Serving All of Georgia", to: "/contact" },
          ]}
        />
      ) : (
        <FeatureStrip />
      )}
      <IntroBand
        eyebrow={page.intro.eyebrow}
        title={page.intro.title}
        text={page.intro.text}
        {...(page.intro.image ? { image: page.intro.image } : {})}
        {...(page.intro.alt ? { alt: page.intro.alt } : {})}
      >
        {page.intro.cta ? <QuoteButton label={page.intro.cta} service={slug} /> : null}
      </IntroBand>
      <div className="gold-line" />

      <section className="section-dark py-12 sm:py-14">
        <div className={container}>
          <SectionTitle eyebrow={grid.eyebrow} title={grid.title} {...(grid.text ? { text: grid.text } : {})} />
          <div
            className={cn(
              "mt-8 grid gap-4 sm:grid-cols-2 lg:gap-5",
              sevenUp && "lg:grid-cols-12",
              !sevenUp && grid.cols === 3 && "lg:grid-cols-3",
              !sevenUp && grid.cols === 4 && "lg:grid-cols-4",
              !sevenUp && grid.cols === 5 && "md:grid-cols-3 xl:grid-cols-5",
            )}
          >
            {grid.items.map((item, i) => (
              <div key={item.title} className={cn(sevenUp && (i < 4 ? "lg:col-span-3" : "lg:col-span-4"))}>
                <ImageCard item={item} to={{ quote: slug }} delay={(i % 5) * 80} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {page.beforeAfter && <BeforeAfter />}
      {page.band && (
        <FeatureBand
          title={page.band.title}
          items={page.band.items}
          steps={page.band.steps ?? false}
          {...(page.band.eyebrow ? { eyebrow: page.band.eyebrow } : {})}
        />
      )}

      <ProjectsSection
        title={page.projects.title}
        items={page.projects.items}
        light={page.projects.light ?? false}
        cols={page.projects.cols ?? 3}
        {...(page.projects.eyebrow ? { eyebrow: page.projects.eyebrow } : {})}
        {...(page.projects.text ? { text: page.projects.text } : {})}
      />

      {page.process && <ProcessRow steps={page.process} />}

      <CtaBanner title={page.cta.title} text={page.cta.text} service={slug} />
    </>
  );
}
