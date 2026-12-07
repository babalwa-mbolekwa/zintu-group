import { defineField, defineType } from "sanity";
import { DIVISIONS } from "./service";

/**
 * A project / photo album: one per event, building job or website.
 * Events & Construction show these as photo albums; Tech shows them as portfolio items.
 */
export const project = defineType({
  name: "project",
  title: "Project / photo album",
  type: "document",
  fields: [
    defineField({
      name: "division",
      type: "string",
      options: { list: DIVISIONS, layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "title",
      type: "string",
      description: "E.g. “Wedding in Sterkspruit” or “4-room house, Herschel”",
      validation: (r) => r.required(),
    }),
    defineField({ name: "location", type: "string", description: "E.g. Sterkspruit, Eastern Cape" }),
    defineField({ name: "date", title: "Date of the event / completion", type: "date", options: { dateFormat: "D MMMM YYYY" } }),
    defineField({ name: "clientType", title: "Client type", type: "string", description: "E.g. Municipality, Private, School, Church" }),
    defineField({ name: "summary", title: "Short description", type: "text", rows: 3 }),
    defineField({ name: "url", title: "Website link (Tech projects)", type: "url", hidden: ({ document }) => document?.division !== "tech" }),
    defineField({
      name: "images",
      title: "Photos",
      description:
        "Drag in all the photos at once. The first photo is the album cover — drag to reorder. Phone photos are fine; they’re resized automatically.",
      type: "array",
      options: { layout: "grid" },
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "caption", type: "string", title: "Caption (optional)" }],
        },
      ],
    }),
    defineField({ name: "featured", title: "Show on home page", type: "boolean", initialValue: false }),
    // Kept for projects created before "date" existed
    defineField({ name: "year", type: "number", hidden: ({ document }) => !document?.year }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: {
    select: { title: "title", location: "location", date: "date", media: "images.0", images: "images" },
    prepare: ({ title, location, date, media, images }) => ({
      title,
      subtitle: [location, date, images?.length ? `${images.length} photos` : null].filter(Boolean).join(" · "),
      media,
    }),
  },
});
