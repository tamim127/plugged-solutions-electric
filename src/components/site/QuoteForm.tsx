import { Building2, ChevronsRight, CircleCheckBig, FileText, House, Info, Layers, Mail, MapPin, Phone, Send, User } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import type { ServiceSlug } from "@/data/site";
import { buildQuoteMailto, validateQuote, type QuoteErrors, type QuoteForm as QuoteValues } from "@/lib/quote";
import { useContact, useQuoteFormId, useServiceLinks } from "@/lib/use-cms";
import { submitQuoteToWix } from "@/lib/wix-forms";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./Sections";

const inputCls =
  "w-full rounded-md border border-ink/35 bg-white min-h-11 py-2.5 pl-10 pr-3 text-base sm:text-sm text-ink placeholder:text-ink/45 transition-shadow focus:border-gold-deep focus:outline-hidden focus:ring-3 focus:ring-gold/40";

function Field({
  label,
  required = true,
  error,
  icon,
  children,
  htmlFor,
  className,
}: {
  label: string;
  required?: boolean;
  error?: string | undefined;
  icon: ReactNode;
  children: ReactNode;
  htmlFor: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block font-display text-sm font-bold text-ink">
        {label} {required ? <span className="text-destructive">*</span> : <span className="font-sans font-normal text-ink-muted">(Optional)</span>}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-3 text-ink/70 [&>svg]:size-4.5">{icon}</span>
        {children}
      </div>
      {error && (
        <p role="alert" className="mt-1 text-xs font-semibold text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

const emptyValues = (initialService?: ServiceSlug): QuoteValues => ({
  name: "",
  email: "",
  phone: "",
  company: "",
  location: "",
  service: initialService ?? "",
  propertyType: "Commercial",
  details: "",
});

type Status = "idle" | "sending" | "sent" | "error";

export function QuoteForm({ initialService }: { initialService?: ServiceSlug }) {
  const id = useId();
  const contact = useContact();
  const serviceLinks = useServiceLinks();
  const formId = useQuoteFormId();
  const [values, setValues] = useState<QuoteValues>(() => emptyValues(initialService));
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = <K extends keyof QuoteValues>(key: K, value: QuoteValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validateQuote(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      if (first) document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    if (!formId) {
      // The Wix form is not configured: fall back to the visitor's mail app.
      window.location.href = buildQuoteMailto(values, contact.email);
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      await submitQuoteToWix(formId, values);
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(emptyValues(initialService));
    setErrors({});
    setStatus("idle");
  };

  return (
    <div id="quote-form" className="scroll-mt-40 rounded-2xl border-2 border-gold bg-paper p-5 text-ink shadow-(--shadow-gold-lg) sm:p-7">
      <Eyebrow tone="light">
        <span className="italic">Request a Quote</span>
      </Eyebrow>
      <h2 className="font-headline mt-2 text-3xl text-ink sm:text-4xl">
        Get a <span className="text-gold-deep">Project Quote</span>
      </h2>

      {status === "sent" ? (
        <div role="status" className="mt-6 rounded-xl border border-gold-deep bg-gold/15 p-6 text-center">
          <CircleCheckBig className="mx-auto size-12 text-gold-deep" />
          <h3 className="mt-3 font-display text-xl font-bold">Thank you, your request has been sent</h3>
          <p className="mt-2 text-sm text-ink-muted">
            A member of our team will review your project details and contact you soon. For anything urgent, call us at{" "}
            <a href={contact.phoneHref} className="font-bold text-ink underline">
              {contact.phone}
            </a>
            .
          </p>
          <button type="button" onClick={reset} className="btn-outline-gold mt-5 px-4 py-2 text-sm">
            Send another request
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-2">
          <p className="text-sm text-ink-muted sm:text-[0.95rem]">
            Complete the form below with your project details, and a member of our team will contact you with a quote.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 [&>*]:min-w-0">
            <Field label="Full Name" htmlFor={`${id}-name`} error={errors.name} icon={<User />}>
              <input id={`${id}-name`} className={inputCls} placeholder="Enter your full name" autoComplete="name" maxLength={100} value={values.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} />
            </Field>
            <Field label="Email Address" htmlFor={`${id}-email`} error={errors.email} icon={<Mail />}>
              <input id={`${id}-email`} type="email" className={inputCls} placeholder="Enter your email address" autoComplete="email" maxLength={255} value={values.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} />
            </Field>
            <Field label="Phone Number" htmlFor={`${id}-phone`} error={errors.phone} icon={<Phone />}>
              <input id={`${id}-phone`} type="tel" className={inputCls} placeholder="(555) 123-4567" autoComplete="tel" maxLength={25} value={values.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} />
            </Field>
            <Field label="Company Name" required={false} htmlFor={`${id}-company`} error={errors.company} icon={<Building2 />}>
              <input id={`${id}-company`} className={inputCls} placeholder="Enter company name" autoComplete="organization" maxLength={120} value={values.company} onChange={(e) => set("company", e.target.value)} />
            </Field>
            <Field className="sm:col-span-2" label="Project Location" htmlFor={`${id}-location`} error={errors.location} icon={<MapPin />}>
              <input id={`${id}-location`} className={inputCls} placeholder="Enter project address (e.g., Marietta, GA 30060)" autoComplete="street-address" maxLength={200} value={values.location} onChange={(e) => set("location", e.target.value)} aria-invalid={!!errors.location} />
            </Field>
            <Field label="Service Needed" htmlFor={`${id}-service`} error={errors.service} icon={<Layers />}>
              <select
                id={`${id}-service`}
                className={cn(inputCls, "cursor-pointer appearance-auto", !values.service && "text-ink/55")}
                value={values.service}
                onChange={(e) => set("service", e.target.value as ServiceSlug | "")}
                aria-invalid={!!errors.service}
              >
                <option value="">Select a service</option>
                {serviceLinks.map((s) => (
                  <option key={s.slug} value={s.slug} className="text-ink">
                    {s.label}
                  </option>
                ))}
              </select>
            </Field>
            <fieldset className="min-w-0">
              <legend className="mb-1.5 font-display text-sm font-bold text-ink">
                Property Type <span className="text-destructive">*</span>
              </legend>
              <div className="grid grid-cols-2 overflow-hidden rounded-md border border-ink/35 bg-white sm:grid-cols-1">
                {(["Commercial", "Residential"] as const).map((t) => {
                  const TypeIcon = t === "Commercial" ? Building2 : House;
                  return (
                    <label
                      key={t}
                      className={cn(
                        "flex min-h-11 cursor-pointer items-center gap-3 px-3 py-2.5 text-base transition-colors sm:py-2 sm:text-sm hover:bg-gold/15 has-focus-visible:ring-3 has-focus-visible:ring-gold/50",
                        values.propertyType === t && "bg-gold/20 font-semibold",
                      )}
                    >
                      <input type="radio" name={`${id}-ptype`} className="size-4 accent-[oklch(0.68_0.15_75)]" checked={values.propertyType === t} onChange={() => set("propertyType", t)} />
                      <TypeIcon className="size-5 text-gold-deep" />
                      {t}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <Field className="sm:col-span-2" label="Project Details" htmlFor={`${id}-details`} error={errors.details} icon={<FileText />}>
              <textarea id={`${id}-details`} rows={3} className={cn(inputCls, "resize-y")} placeholder="Tell us about your project (scope of work, timeline, building size, any special requirements, etc.)" maxLength={1500} value={values.details} onChange={(e) => set("details", e.target.value)} aria-invalid={!!errors.details} />
            </Field>
          </div>
          {status === "error" && (
            <p role="alert" className="mt-4 rounded-md border border-destructive bg-destructive/10 px-4 py-2.5 text-sm text-ink">
              We could not send your request just now. Please try again, or call us at{" "}
              <a href={contact.phoneHref} className="font-bold underline">
                {contact.phone}
              </a>{" "}
              or{" "}
              <a href={buildQuoteMailto(values, contact.email)} className="font-bold underline">
                email your details
              </a>
              .
            </p>
          )}
          <p className="mt-4 flex items-center gap-3 rounded-md bg-gold/25 px-4 py-2.5 text-sm italic text-ink">
            <Info className="size-5 shrink-0" />
            Your request goes straight to our team, and we will reply to the email address you enter.
          </p>
          <button type="submit" disabled={status === "sending"} className="btn-gold group mt-4 w-full py-3 text-lg disabled:opacity-70">
            <Send className="relative z-10 size-5 fill-ink" />
            <span className="relative z-10">{status === "sending" ? "Sending..." : "Submit Request"}</span>
            <ChevronsRight className="relative z-10 size-5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={3} />
          </button>
        </form>
      )}
    </div>
  );
}
