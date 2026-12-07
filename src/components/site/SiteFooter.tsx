import { Link } from "@tanstack/react-router";
import { ChevronRight, Mail, Map, MapPin, Phone } from "lucide-react";
import { logoSrc } from "@/data/site";
import { useContact, useServiceLinks } from "@/lib/use-cms";

const linkCls =
  "group flex items-center gap-2 py-1 text-sm text-foreground/90 transition-all hover:translate-x-1 hover:text-gold";

export function SiteFooter() {
  const contact = useContact();
  const serviceLinks = useServiceLinks();
  return (
    <footer className="section-dark">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1.2fr_1.3fr]">
        <div>
          <Link to="/" aria-label="Plugged Solutions LLC home" className="inline-block">
            <img
              src={logoSrc}
              alt="Plugged Solutions LLC"
              width={1920}
              height={869}
              loading="lazy"
              className="h-24 w-auto transition-transform duration-300 hover:scale-105"
            />
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-foreground/85">
            Plugged Solutions LLC is an electrical contracting company based in Marietta, Georgia, providing
            commercial and residential electrical services throughout Georgia.
          </p>
        </div>

        <div className="lg:border-l lg:border-gold/50 lg:pl-8">
          <h2 className="font-display text-lg font-bold">Quick Links</h2>
          <ul className="mt-3">
            <li>
              <Link to="/" className={linkCls} activeOptions={{ exact: true }} activeProps={{ className: "text-gold" }}>
                <ChevronRight className="size-4 text-gold" /> Home
              </Link>
            </li>
            <li>
              <Link to="/about" className={linkCls} activeProps={{ className: "text-gold" }}>
                <ChevronRight className="size-4 text-gold" /> About Us
              </Link>
            </li>
            <li>
              <Link to="/" hash="services" className={linkCls}>
                <ChevronRight className="size-4 text-gold" /> Services
              </Link>
            </li>
            <li>
              <Link to="/projects" className={linkCls} activeProps={{ className: "text-gold" }}>
                <ChevronRight className="size-4 text-gold" /> Projects
              </Link>
            </li>
            <li>
              <Link to="/contact" className={linkCls} activeProps={{ className: "text-gold" }}>
                <ChevronRight className="size-4 text-gold" /> Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:border-l lg:border-gold/50 lg:pl-8">
          <h2 className="font-display text-lg font-bold">Our Services</h2>
          <ul className="mt-3">
            {serviceLinks.map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className={linkCls}
                  activeProps={{ className: "text-gold" }}
                >
                  <ChevronRight className="size-4 shrink-0 text-gold" /> {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:border-l lg:border-gold/50 lg:pl-8">
          <h2 className="font-display text-lg font-bold">Contact Us</h2>
          <ul className="mt-3 space-y-3 text-sm">
            <li>
              <a href={contact.phoneHref} className="flex items-center gap-3 transition-colors hover:text-gold">
                <Phone className="size-5 shrink-0 fill-gold text-gold" /> {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 break-all transition-colors hover:text-gold">
                <Mail className="size-5 shrink-0 text-gold" /> {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-gold" />
              <span>
                {contact.addressLine1}
                <br />
                {contact.addressLine2}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Map className="size-5 shrink-0 text-gold" /> {contact.serviceArea}
            </li>
          </ul>
        </div>
      </div>

      <div className="h-px bg-gold/70" />
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-2 px-4 py-4 text-xs sm:px-6 md:flex-row">
        <p>© {new Date().getFullYear()} Plugged Solutions LLC. All Rights Reserved.</p>
        <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-display font-semibold tracking-[0.14em]">
          <span>LICENSED</span>
          <span className="h-3 w-px bg-gold" />
          <span>INSURED</span>
          <span className="h-3 w-px bg-gold" />
          <span>COMMERCIAL &amp; RESIDENTIAL ELECTRICAL CONTRACTING</span>
        </p>
      </div>
    </footer>
  );
}
