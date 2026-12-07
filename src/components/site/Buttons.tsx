import { Link } from "@tanstack/react-router";
import { ChevronsRight, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ServiceSlug } from "@/data/site";
import { useContact } from "@/lib/use-cms";

export function QuoteButton({
  label = "Request a Quote",
  service,
  className,
}: {
  label?: string;
  service?: ServiceSlug;
  className?: string;
}) {
  return (
    <Link to="/contact" search={service ? { service } : {}} className={cn("btn-gold group", className)}>
      <span className="relative z-10">{label}</span>
      <ChevronsRight className="relative z-10 size-4.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={3} />
    </Link>
  );
}

export function CallButton({ className }: { className?: string }) {
  const contact = useContact();
  return (
    <a href={contact.phoneHref} aria-label={`Call us at ${contact.phone}`} className={cn("btn-outline-gold", className)}>
      <Phone className="size-4.5 fill-current" />
      Call Us
    </a>
  );
}

export function ArrowLink({
  to,
  label,
  className,
}: {
  to: "/projects" | "/about";
  label: string;
  className?: string;
}) {
  return (
    <Link to={to} className={cn("btn-outline-gold group px-4 py-2 text-sm", className)}>
      {label}
      <ChevronsRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={3} />
    </Link>
  );
}
