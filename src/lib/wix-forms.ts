// Sends a quote request to the "Quote Request" form in Wix Forms, as an anonymous visitor.
// Wix Forms then keeps the submission in the site's Forms & Submissions dashboard, and the
// owner notification set for that form emails the owner.
import { wixClient } from "./wix-cms";
import { serviceLabelFor, type QuoteForm } from "./quote";

// Field targets of the Quote Request form (see the form's fields in Wix Forms).
const TARGET = {
  name: "full_name_q1",
  email: "email_q2",
  phone: "phone_q3",
  company: "company_q4",
  location: "location_q5",
  service: "service_q6",
  propertyType: "property_type_q7",
  details: "details_q8",
} as const;

// Wix Forms' phone validator only accepts E.164 (e.g. +16787872022); it rejects "(678) 787-2022".
// Visitors type phones many ways, so normalize digits here: 10 digits -> +1 (US), 11 starting with 1 -> +1...
export function toE164(phone: string): string {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("+")) return `+${digits}`;
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return trimmed;
}

export async function submitQuoteToWix(formId: string, f: QuoteForm): Promise<void> {
  const submissions: Record<string, string> = {
    [TARGET.name]: f.name.trim(),
    [TARGET.email]: f.email.trim(),
    [TARGET.phone]: toE164(f.phone),
    [TARGET.location]: f.location.trim(),
    [TARGET.service]: serviceLabelFor(f.service),
    [TARGET.propertyType]: f.propertyType,
    [TARGET.details]: f.details.trim(),
  };
  if (f.company.trim()) submissions[TARGET.company] = f.company.trim();

  const res = await wixClient.fetchWithAuth("https://www.wixapis.com/form-submission-service/v4/submissions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ submission: { formId, submissions } }),
  });
  if (!res.ok) throw new Error(`Quote form submission failed: ${res.status}`);
}
