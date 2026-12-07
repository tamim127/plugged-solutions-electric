import { createFileRoute } from "@tanstack/react-router";
import { Mail, Map, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Reveal } from "@/components/site/Reveal";
import { container, CtaBanner, Eyebrow, FeatureBand, Hero } from "@/components/site/Sections";
import { Title } from "@/components/site/Title";
import type { IconName } from "@/components/site/icons";
import { img } from "@/data/images";
import { isServiceSlug } from "@/data/service-pages";
import type { ServiceSlug } from "@/data/site";
import { useBlocks, useContact } from "@/lib/use-cms";

const title = "Contact / Request a Quote | Plugged Solutions LLC";
const description =
  "Request a quote for your electrical project. Call (678) 787-2022 or send your project details to Plugged Solutions LLC, serving all of Georgia.";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: ServiceSlug } => {
    const raw = search["service"];
    return typeof raw === "string" && isServiceSlug(raw) ? { service: raw } : {};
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
  component: Contact,
});

function InfoCard({ icon, label, value, note, href }: { icon: ReactNode; label: string; value: ReactNode; note: string; href?: string }) {
  const inner = (
    <>
      <span className="flex w-14 shrink-0 justify-center text-gold transition-transform duration-300 group-hover:scale-110 [&>svg]:size-10">{icon}</span>
      <span className="min-w-0">
        <span className="block font-display font-bold text-foreground">{label}</span>
        <span className="block break-words font-display text-xl font-extrabold leading-tight text-gold sm:text-2xl">{value}</span>
        <span className="mt-0.5 block text-sm text-foreground/90">{note}</span>
      </span>
    </>
  );
  const cls = "card-gold group flex items-center gap-3 px-4 py-4";
  return href ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

function Contact() {
  const { service } = Route.useSearch();
  const contact = useContact();
  const b = useBlocks("contact");

  const hero = b("hero", {
    title: "Request a *Quote*",
    text: "Tell us about your electrical project and our team will get back to you.",
    image: img.contactHero,
    imageAlt: "Plugged Solutions electrician beside a service van",
  });
  const intro = b("intro", {
    eyebrow: "Get in Touch",
    title: "Contact *Plugged Solutions LLC*",
    text: "Have a question, need an estimate, or ready to start a project? We're here to help. Reach out by phone, email, or use the request a quote form.",
  });
  const cardPhone = b("card-phone", { title: "Phone", text: "Tap to call our team." });
  const cardEmail = b("card-email", { title: "Email", text: "Send us your project details any time." });
  const cardLocation = b("card-location", { title: "Location", text: contact.addressLine1 });
  const cardArea = b("card-service-area", {
    title: "Service Area",
    text: "Proudly serving all of Georgia and surrounding communities.",
    value: "All of Georgia",
  });
  const area = b("service-area-map", { title: "Our Service Area", image: img.contactArea, imageAlt: "Atlanta at night" });
  const featureSection = b("feature-section", {
    eyebrow: "Why Contact Us",
    title: "Why *Contact Us*",
    text: "A responsive, experienced electrical partner committed to quality work, clear communication, and reliable project delivery.",
  });
  const features = [
    { icon: "shield", title: "Experienced & Licensed Team", text: "Skilled professionals with the expertise to handle projects of any size." },
    { icon: "bolt", title: "Comprehensive Electrical Services", text: "A full range of commercial, residential, and specialized electrical solutions." },
    { icon: "handshake", title: "Responsive Communication", text: "Prompt, professional follow-up from a local team you can count on." },
    { icon: "award", title: "Quality & Reliable Workmanship", text: "Safe, code-compliant, and long-lasting electrical solutions." },
  ].map((d, i) => {
    const v = b(`feature-${i + 1}`, d);
    return { icon: v.icon as IconName, title: v.title, text: v.text };
  });
  const cta = b("cta", {
    title: "Ready to *Get Started?*",
    text: "Request a quote today and let Plugged Solutions LLC power your next project.",
  });

  return (
    <>
      <Hero title={hero.title} text={hero.text} image={hero.image} alt={hero.imageAlt} italicText />
      <div className="gold-line" />

      <section className="section-dark py-10 sm:py-14">
        <div className={`${container} grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-10`}>
          <div className="min-w-0 lg:order-2">
            <Reveal>
              <QuoteForm key={service ?? "none"} {...(service ? { initialService: service } : {})} />
            </Reveal>
          </div>

          <div className="min-w-0">
            <Reveal>
              <Eyebrow>{intro.eyebrow}</Eyebrow>
              <h2 className="font-headline mt-2 text-3xl sm:text-4xl">
                <Title text={intro.title} />
              </h2>
              <p className="mt-3 text-sm text-foreground/90 sm:text-base">{intro.text}</p>
            </Reveal>
            <div className="mt-6 grid gap-4">
              <Reveal>
                <InfoCard icon={<Phone className="fill-gold" />} label={cardPhone.title} value={contact.phone} note={cardPhone.text} href={contact.phoneHref} />
              </Reveal>
              <Reveal delay={70}>
                <InfoCard
                  icon={<Mail />}
                  label={cardEmail.title}
                  value={<span className="text-base sm:text-lg">{contact.email}</span>}
                  note={cardEmail.text}
                  href={`mailto:${contact.email}`}
                />
              </Reveal>
              <Reveal delay={140}>
                <InfoCard icon={<MapPin className="fill-gold text-background" />} label={cardLocation.title} value={contact.addressLine2} note={cardLocation.text} />
              </Reveal>
              <Reveal delay={210}>
                <InfoCard icon={<Map />} label={cardArea.title} value={cardArea.value} note={cardArea.text} />
              </Reveal>
              <Reveal delay={280}>
                <div className="card-gold group relative isolate aspect-[16/10] overflow-hidden">
                  <img src={area.image} alt={area.imageAlt} loading="lazy" width={1200} height={800} className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 -z-10 bg-linear-to-l from-black/70 to-transparent" />
                  <p className="absolute right-4 top-3 font-headline text-xl">{area.title}</p>
                  <svg viewBox="0 0 200 180" aria-hidden className="absolute bottom-3 right-3 h-[72%] drop-shadow-[0_0_10px_var(--gold)]">
                    <path
                      d="M62 18 L110 8 L152 22 L186 58 L190 104 L168 146 L122 170 L74 164 L34 136 L14 92 L26 46 Z"
                      className="animate-glow-pulse fill-gold/25 stroke-gold"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                    <path d="M62 18 L96 70 L152 22 M96 70 L186 58 M96 70 L190 104 M96 70 L122 170 M96 70 L34 136 M96 70 L14 92" className="stroke-gold/50" strokeWidth="1" fill="none" />
                    <circle cx="72" cy="52" r="6" className="fill-gold stroke-black" strokeWidth="2" />
                    <text x="84" y="57" className="fill-white font-display text-[11px] font-bold">Marietta</text>
                    <text x="80" y="112" className="fill-white font-display text-[15px] font-extrabold tracking-wider">ATLANTA</text>
                  </svg>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <FeatureBand eyebrow={featureSection.eyebrow} title={featureSection.title} text={featureSection.text} items={features} />

      <CtaBanner title={cta.title} text={cta.text} />
    </>
  );
}
