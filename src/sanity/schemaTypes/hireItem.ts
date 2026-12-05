import { defineField, defineType } from "sanity";
import { HIRE_CATEGORIES } from "@/lib/categories";


export const hireItem = defineType({
  name: "hireItem",
  title: "Hire item (Events)",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({
      name: "category",
      type: "string",
      options: { list: HIRE_CATEGORIES, layout: "dropdown" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "capacity", type: "string", description: "E.g. “Seats about 100 people” or “10m x 20m”" }),
    defineField({ name: "priceFrom", title: "Price from (R)", type: "number", description: "Leave empty to show “Price on request”" }),
    defineField({ name: "priceUnit", title: "Price per", type: "string", initialValue: "per day", description: "E.g. per day, per item, per event" }),
    defineField({
      name: "quantityAvailable",
      title: "How many we own",
      type: "number",
      description: "Internal — used later for availability. Not shown to customers.",
    }),
    defineField({
      name: "images",
      type: "array",
      of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Describe the photo" }] }],
      description: "Landscape photos work best. Phone photos are fine — they are resized automatically.",
    }),
    defineField({ name: "featured", title: "Show on home page", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "Sort order", type: "number", initialValue: 100 }),
  ],
  orderings: [{ title: "Sort order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "category", media: "images.0" } },
});
