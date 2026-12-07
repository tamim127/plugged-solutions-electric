import { serviceLinks, type ServiceSlug } from "@/data/site";

export type QuoteForm = {
  name: string;
  email: string;
  phone: string;
  company: string;
  location: string;
  service: ServiceSlug | "";
  propertyType: "Commercial" | "Residential";
  details: string;
};

export type QuoteErrors = Partial<Record<keyof QuoteForm, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Required: name, email, phone, project location, service needed and project details. Company is optional. */
export function validateQuote(f: QuoteForm): QuoteErrors {
  const e: QuoteErrors = {};
  if (!f.name.trim()) e.name = "Please enter your full name.";
  else if (f.name.length > 100) e.name = "Name is too long.";
  if (!emailRe.test(f.email.trim()) || f.email.length > 255) e.email = "Please enter a valid email address.";
  if (f.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a phone number with area code.";
  if (f.company.length > 120) e.company = "Company name is too long.";
  if (!f.location.trim()) e.location = "Please enter the project location.";
  else if (f.location.length > 200) e.location = "Location is too long.";
  if (!f.service) e.service = "Please choose the service you need.";
  if (f.details.trim().length < 10) e.details = "Please tell us a little about your project.";
  else if (f.details.length > 1500) e.details = "Please keep the details under 1500 characters.";
  return e;
}

export function serviceLabelFor(slug: ServiceSlug | ""): string {
  return serviceLinks.find((s) => s.slug === slug)?.label ?? "";
}

/**
 * Fallback when the Wix form cannot be reached: an email that opens in the visitor's mail app,
 * addressed to the business inbox.
 */
export function buildQuoteMailto(f: QuoteForm, toEmail: string): string {
  const serviceLabel = serviceLabelFor(f.service);
  const subject = `Quote request: ${serviceLabel} (${f.propertyType})`;
  const body = [
    `Name: ${f.name.trim()}`,
    `Email: ${f.email.trim()}`,
    `Phone: ${f.phone.trim()}`,
    f.company.trim() ? `Company: ${f.company.trim()}` : null,
    `Project location: ${f.location.trim()}`,
    `Service needed: ${serviceLabel}`,
    `Property type: ${f.propertyType}`,
    "",
    "Project details:",
    f.details.trim(),
  ]
    .filter((l) => l !== null)
    .join("\n");
  return `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
