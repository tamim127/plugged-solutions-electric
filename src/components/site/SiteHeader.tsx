import { Link, useLocation } from "@tanstack/react-router";
import { Building2, ChevronDown, ChevronRight, MapPin, Menu, X, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { logoSrc } from "@/data/site";
import { useContact, useServiceLinks } from "@/lib/use-cms";
import { cn } from "@/lib/utils";
import { CallButton, QuoteButton } from "./Buttons";

const navLink =
  "relative px-1 py-2 font-display text-[0.95rem] font-semibold text-foreground transition-colors hover:text-gold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-gold after:shadow-[0_0_10px_var(--gold)] after:transition-transform after:duration-300 hover:after:scale-x-100";
const navActive = "text-gold after:scale-x-100";

export function SiteHeader() {
  const contact = useContact();
  const serviceLinks = useServiceLinks();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const servicesBtnRef = useRef<HTMLButtonElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  // Left edge of the Services menu, measured against the main bar so the menu hangs from the
  // bottom of the bar and is centred on the Services button (menu width: w-80 = 320px).
  const [menuLeft, setMenuLeft] = useState(0);
  const openServices = () => {
    const btn = servicesBtnRef.current;
    const bar = barRef.current;
    if (btn && bar) {
      const b = btn.getBoundingClientRect();
      const r = bar.getBoundingClientRect();
      setMenuLeft(b.left - r.left + b.width / 2 - 160);
    }
    setServicesOpen(true);
  };
  const onServices = pathname.startsWith("/services");

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  return (
    <header className="sticky top-0 z-50">
      {/* Top info bar */}
      <div className="bg-black text-[0.7rem] text-foreground sm:text-xs">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-1.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3 sm:gap-5">
            <span className="flex shrink-0 items-center gap-1.5">
              <MapPin className="size-3.5 fill-gold text-black" />
              Marietta, Georgia
            </span>
            <span className="h-3.5 w-px shrink-0 bg-gold" />
            <span className="flex min-w-0 items-center gap-1.5">
              <Building2 className="size-3.5 shrink-0 text-gold" />
              <span className="truncate">{contact.serviceArea}</span>
            </span>
          </div>
          <div className="hidden items-center gap-3 font-display font-semibold tracking-[0.14em] md:flex">
            <Zap className="animate-bolt size-3.5 fill-gold text-gold" />
            <span>COMMERCIAL</span>
            <span className="h-3 w-px bg-gold" />
            <span>RESIDENTIAL</span>
            <span className="h-3 w-px bg-gold" />
            <span>ELECTRICAL CONTRACTING</span>
          </div>
        </div>
      </div>
      <div className="h-px bg-gold/80" />

      {/* Main bar */}
      <div
        ref={barRef}
        className={cn(
          "section-dark relative border-b border-gold/60 transition-shadow duration-300",
          scrolled && "shadow-[0_10px_30px_-12px_black]",
        )}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" aria-label="Plugged Solutions LLC home" className="group shrink-0">
            <img
              src={logoSrc}
              alt="Plugged Solutions LLC"
              width={1920}
              height={869}
              className={cn(
                "w-auto drop-shadow-[0_0_10px_color-mix(in_oklab,var(--gold)_45%,transparent)] transition-all duration-300 group-hover:scale-[1.04] group-hover:drop-shadow-[0_0_18px_var(--gold)]",
                scrolled ? "h-14 md:h-[4.5rem]" : "h-[4.5rem] md:h-24",
              )}
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-8">
            <Link to="/" className={navLink} activeProps={{ className: navActive }} activeOptions={{ exact: true }}>
              Home
            </Link>
            <Link to="/about" className={navLink} activeProps={{ className: navActive }}>
              About Us
            </Link>
            <div
              ref={dropdownRef}
              onMouseEnter={openServices}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                ref={servicesBtnRef}
                type="button"
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                onClick={openServices}
                className={cn(navLink, "flex cursor-pointer items-center gap-1.5", onServices && navActive)}
              >
                Services
                <ChevronDown className={cn("size-4 transition-transform duration-300", servicesOpen && "rotate-180")} />
              </button>
              <div
                style={{ left: menuLeft }}
                className={cn(
                  "absolute top-full w-80 pt-0 transition-[opacity,transform] duration-200",
                  servicesOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
                )}
              >
                <ul className="overflow-hidden rounded-xl border border-gold/80 bg-black/95 p-2 shadow-(--shadow-gold) backdrop-blur-md">
                  {serviceLinks.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        className="group/item flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-gold hover:pl-4 hover:text-ink"
                        activeProps={{ className: "bg-gold/15 text-gold" }}
                      >
                        <ChevronRight className="size-4 shrink-0 text-gold transition-colors group-hover/item:text-ink" />
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Link to="/projects" className={navLink} activeProps={{ className: navActive }}>
              Projects
            </Link>
            <Link to="/contact" className={navLink} activeProps={{ className: navActive }}>
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <CallButton className="hidden px-4 py-2 text-sm sm:inline-flex" />
            <QuoteButton className="hidden px-4 py-2 text-sm md:inline-flex" />
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-gold text-gold transition-colors hover:bg-gold hover:text-ink lg:hidden"
            >
              {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={cn(
            "grid overflow-hidden transition-[grid-template-rows] duration-300 lg:hidden",
            menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="min-h-0" inert={!menuOpen}>
            <nav
              aria-label="Mobile"
              className="mx-auto flex max-h-[calc(100vh-9rem)] max-w-[1600px] flex-col gap-1 overflow-y-auto border-t border-gold/40 px-4 py-4 sm:px-6"
            >
              {(
                [
                  ["/", "Home"],
                  ["/about", "About Us"],
                ] as const
              ).map(([to, label]) => (
                <Link
                  key={to}
                  to={to}
                  activeOptions={{ exact: true }}
                  className="rounded-lg px-3 py-3 font-display font-semibold text-foreground hover:bg-gold/10"
                  activeProps={{ className: "text-gold bg-gold/10" }}
                >
                  {label}
                </Link>
              ))}
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((o) => !o)}
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-lg px-3 py-3 text-left font-display font-semibold hover:bg-gold/10",
                  onServices ? "text-gold" : "text-foreground",
                )}
              >
                Services
                <ChevronDown className={cn("size-5 transition-transform", mobileServicesOpen && "rotate-180")} />
              </button>
              {mobileServicesOpen && (
                <ul className="mb-1 ml-3 border-l border-gold/50 pl-2">
                  {serviceLinks.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        className="block rounded-lg px-3 py-3 text-base text-foreground hover:bg-gold/10 sm:py-2.5 sm:text-sm"
                        activeProps={{ className: "text-gold" }}
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {(
                [
                  ["/projects", "Projects"],
                  ["/contact", "Contact"],
                ] as const
              ).map(([to, label]) => (
                <Link
                  key={to}
                  to={to}
                  className="rounded-lg px-3 py-3 font-display font-semibold text-foreground hover:bg-gold/10"
                  activeProps={{ className: "text-gold bg-gold/10" }}
                >
                  {label}
                </Link>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-3">
                <CallButton />
                <QuoteButton />
              </div>
            </nav>
          </div>
        </div>
      </div>
      <div className="gold-line h-0.5" />
    </header>
  );
}
