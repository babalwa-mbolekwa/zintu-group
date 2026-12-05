import { defineField, defineType } from "sanity";

export const DIVISIONS = [
  { title: "Zintu Events", value: "events" },
  { title: "Zintu Construction", value: "construction" },
  { title: "Zintu Tech", value: "tech" },
];

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({
      name: "division",
      type: "string",
      options: { list: DIVISIONS, layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "startingFrom", title: "Starting from (R)", type: "number", description: "Optional" }),
    defineField({ name: "order", title: "Sort order", type: "number", initialValue: 100 }),
  ],
  preview: { select: { title: "title", subtitle: "division" } },
});
