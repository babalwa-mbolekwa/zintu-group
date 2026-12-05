import { defineField, defineType } from "sanity";
import { DIVISIONS } from "./service";

export const project = defineType({
  name: "project",
  title: "Project / past work",
  type: "document",
  fields: [
    defineField({
      name: "division",
      type: "string",
      options: { list: DIVISIONS, layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "location", type: "string", description: "E.g. Sterkspruit, Eastern Cape" }),
    defineField({ name: "clientType", title: "Client type", type: "string", description: "E.g. Municipality, Private, School, Church" }),
    defineField({ name: "year", type: "number" }),
    defineField({ name: "summary", type: "text", rows: 4 }),
    defineField({ name: "url", title: "Website link (Tech projects)", type: "url" }),
    defineField({
      name: "images",
      type: "array",
      of: [{ type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Describe the photo" }] }],
    }),
    defineField({ name: "featured", title: "Show on home page", type: "boolean", initialValue: false }),
  ],
  orderings: [{ title: "Newest first", name: "yearDesc", by: [{ field: "year", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "location", media: "images.0" } },
});
