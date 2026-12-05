import { defineField, defineType } from "sanity";
import { DIVISIONS } from "./service";

export const testimonial = defineType({
  name: "testimonial",
  type: "document",
  fields: [
    defineField({ name: "quote", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "name", title: "Client name", type: "string" }),
    defineField({ name: "division", type: "string", options: { list: DIVISIONS } }),
  ],
  preview: { select: { title: "name", subtitle: "quote" } },
});
