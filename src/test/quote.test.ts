import { describe, expect, it } from "vitest";
import { buildQuoteMailto, validateQuote, type QuoteForm } from "@/lib/quote";
import { toE164 } from "@/lib/wix-forms";

const valid: QuoteForm = {
  name: "Jane Doe",
  email: "jane@example.com",
  phone: "(678) 555-0100",
  company: "",
  location: "Marietta, GA 30060",
  service: "ev-charging-installation",
  propertyType: "Residential",
  details: "Level 2 charger in a two-car garage.",
};

describe("quote request", () => {
  it("accepts a complete request without a company name", () => {
    expect(validateQuote(valid)).toEqual({});
  });

  it("requires location, service needed and project details", () => {
    const errors = validateQuote({ ...valid, location: " ", service: "", details: "" });
    expect(Object.keys(errors).sort()).toEqual(["details", "location", "service"]);
  });

  it("rejects a malformed email and a short phone number", () => {
    const errors = validateQuote({ ...valid, email: "jane@", phone: "555-0100" });
    expect(Object.keys(errors).sort()).toEqual(["email", "phone"]);
  });

  it("normalizes US phone numbers to E.164 for Wix Forms", () => {
    expect(toE164("(678) 787-2022")).toBe("+16787872022");
    expect(toE164("678-787-2022")).toBe("+16787872022");
    expect(toE164("1 678 787 2022")).toBe("+16787872022");
    expect(toE164("+1 (678) 787-2022")).toBe("+16787872022");
  });

  it("addresses the email to the business inbox with the request details", () => {
    const url = buildQuoteMailto(valid, "owner@example.com");
    expect(url.startsWith("mailto:owner@example.com?subject=")).toBe(true);
    const body = decodeURIComponent(url.split("&body=")[1] ?? "");
    expect(body).toContain("Service needed: EV Charging Installation");
    expect(body).toContain("Project location: Marietta, GA 30060");
    expect(body).toContain("Level 2 charger in a two-car garage.");
  });
});
