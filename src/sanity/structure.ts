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
                .title("Past events")
                .child(S.documentList().title("Past events").filter('_type == "project" && division == "events"')),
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
                .title("Projects")
                .child(S.documentList().title("Projects").filter('_type == "project" && division == "construction"')),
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
                .child(S.documentList().title("Portfolio").filter('_type == "project" && division == "tech"')),
            ]),
        ),
      S.divider(),
      S.documentTypeListItem("testimonial").title("Testimonials"),
      S.divider(),
      S.listItem().title("All services").child(S.documentTypeList("service")),
      S.listItem().title("All projects").child(S.documentTypeList("project")),
    ]);
