import { defineField, defineType } from "sanity";

export const eventPackage = defineType({
  name: "eventPackage",
  title: "Package (Events)",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "includes", title: "What’s included", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "priceFrom", title: "Price from (R)", type: "number" }),
    defineField({ name: "image", type: "image", options: { hotspot: true } }),
    defineField({ name: "order", title: "Sort order", type: "number", initialValue: 100 }),
  ],
  preview: { select: { title: "name", media: "image" } },
});
