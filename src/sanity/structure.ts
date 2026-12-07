import type { StructureResolver } from "sanity/structure";

/** Organises the Studio sidebar by division so staff can find things easily. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Zintu Group")
    .items([
      S.listItem()
        .title("Company details")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.listItem()
        .title("Zintu Events")
        .child(
          S.list()
            .title("Zintu Events")
            .items([
              S.documentTypeListItem("hireItem").title("Hire items"),
              S.documentTypeListItem("eventPackage").title("Packages"),
              S.listItem()
                .title("Photo albums (past events)")
                .child(
                  S.documentList()
                    .title("Photo albums (past events)")
                    .apiVersion("2025-10-01")
                    .filter('_type == "project" && division == "events"')
                    .initialValueTemplates([S.initialValueTemplateItem("project-events")]),
                ),
            ]),
        ),
      S.listItem()
        .title("Zintu Construction")
        .child(
          S.list()
            .title("Zintu Construction")
            .items([
              S.listItem()
                .title("Services")
                .child(S.documentList().title("Services").filter('_type == "service" && division == "construction"')),
              S.listItem()
                .title("Photo albums (projects)")
                .child(
                  S.documentList()
                    .title("Photo albums (projects)")
                    .apiVersion("2025-10-01")
                    .filter('_type == "project" && division == "construction"')
                    .initialValueTemplates([S.initialValueTemplateItem("project-construction")]),
                ),
            ]),
        ),
      S.listItem()
        .title("Zintu Tech")
        .child(
          S.list()
            .title("Zintu Tech")
            .items([
              S.listItem()
                .title("Services")
                .child(S.documentList().title("Services").filter('_type == "service" && division == "tech"')),
              S.listItem()
                .title("Portfolio")
                .child(
                  S.documentList()
                    .title("Portfolio")
                    .apiVersion("2025-10-01")
                    .filter('_type == "project" && division == "tech"')
                    .initialValueTemplates([S.initialValueTemplateItem("project-tech")]),
                ),
            ]),
        ),
      S.divider(),
      S.documentTypeListItem("testimonial").title("Testimonials"),
      S.divider(),
      S.listItem().title("All services").child(S.documentTypeList("service")),
      S.listItem().title("All projects").child(S.documentTypeList("project")),
    ]);
