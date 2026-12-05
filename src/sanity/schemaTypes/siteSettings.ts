import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Company details",
  type: "document",
  groups: [
    { name: "contact", title: "Contact", default: true },
    { name: "compliance", title: "Compliance & tenders" },
    { name: "social", title: "Social media" }
  ],
  fields: [
    defineField({ name: "companyName", title: "Company name", type: "string", initialValue: "Zintu Group (Pty) Ltd", group: "contact" }),
    defineField({ name: "tagline", type: "string", group: "contact" }),
    defineField({ name: "phone", title: "Phone number (as shown on the site)", type: "string", description: "E.g. 076 123 4567", group: "contact" }),
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp number",
      type: "string",
      description: "International format, digits only, e.g. 27761234567",
      validation: (r) => r.regex(/^\d{10,15}$/, { name: "digits only" }),
      group: "contact",
    }),
    defineField({ name: "email", type: "string", group: "contact" }),
    defineField({ name: "address", type: "text", rows: 3, group: "contact" }),
    defineField({ name: "serviceAreas", title: "Areas served", type: "array", of: [{ type: "string" }], options: { layout: "tags" }, group: "contact" }),
    defineField({ name: "cipcNumber", title: "CIPC registration number", type: "string", group: "compliance" }),
    defineField({ name: "csdNumber", title: "CSD supplier number", type: "string", group: "compliance" }),
    defineField({ name: "bbbeeLevel", title: "B-BBEE level", type: "string", group: "compliance" }),
    defineField({ name: "cidbGrading", title: "CIDB grading", type: "string", group: "compliance" }),
    defineField({ name: "taxCompliant", title: "Tax compliance status valid", type: "boolean", initialValue: true, group: "compliance" }),
    defineField({
      name: "companyProfile",
      title: "Company profile (PDF)",
      type: "file",
      options: { accept: "application/pdf" },
      group: "compliance",
    }),
    defineField({ name: "facebookUrl", title: "Facebook page link", type: "url", group: "social" }),
    defineField({ name: "instagramUrl", title: "Instagram link", type: "url", group: "social" }),
    defineField({ name: "tiktokUrl", title: "TikTok link", type: "url", group: "social" }),
  ],
  preview: { prepare: () => ({ title: "Company details" }) },
});
