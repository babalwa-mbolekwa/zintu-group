"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  name: "zintu-group",
  title: "Zintu Group",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // "Company details" is a single document — hide it from the "create new" menu
    templates: (templates) => [
      ...templates.filter((t) => t.schemaType !== "siteSettings"),
      // "+ New" inside a division's album list starts with that division already picked
      ...(["events", "construction", "tech"] as const).map((division) => ({
        id: `project-${division}`,
        title: "Project / photo album",
        schemaType: "project",
        value: { division },
      })),
    ],
  },
  document: {
    actions: (actions, ctx) =>
      ctx.schemaType === "siteSettings"
        ? actions.filter((a) => a.action && ["publish", "discardChanges", "restore"].includes(a.action))
        : actions,
  },
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],
});
