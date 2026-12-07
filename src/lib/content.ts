import { cacheLife, cacheTag } from "next/cache";
import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import type { Division, EventPackage, HireItem, Project, Service, SiteSettings, Testimonial } from "./types";
import {
  fallbackHireItems,
  fallbackPackages,
  fallbackProjects,
  fallbackServices,
  fallbackSettings,
  fallbackTestimonials,
} from "./fallback-data";

/** Every Sanity read is tagged "sanity" so the webhook can refresh all content at once. */
async function sanityFetch<T>(query: string, params: Record<string, unknown>, fallback: T): Promise<T> {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity");
  if (!client) return fallback;
  try {
    const result = await client.fetch<T>(query, params);
    return result ?? fallback;
  } catch (error) {
    console.error("Sanity fetch failed, using fallback content", error);
    return fallback;
  }
}

const SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  ..., "companyProfileUrl": companyProfile.asset->url
}`);

export async function getSettings(): Promise<SiteSettings> {
  const data = await sanityFetch<SiteSettings | null>(SETTINGS_QUERY, {}, null);
  return { ...fallbackSettings, ...(data ?? {}) };
}

const HIRE_ITEMS_QUERY = defineQuery(`*[_type == "hireItem"] | order(order asc, name asc){
  _id, name, "slug": slug.current, category, description, capacity, priceFrom, priceUnit, images, featured
}`);

export async function getHireItems(): Promise<HireItem[]> {
  return sanityFetch<HireItem[]>(HIRE_ITEMS_QUERY, {}, fallbackHireItems);
}

const PACKAGES_QUERY = defineQuery(`*[_type == "eventPackage"] | order(order asc){
  _id, name, description, includes, priceFrom, image
}`);

export async function getPackages(): Promise<EventPackage[]> {
  return sanityFetch<EventPackage[]>(PACKAGES_QUERY, {}, fallbackPackages);
}

const SERVICES_QUERY = defineQuery(`*[_type == "service" && division == $division] | order(order asc){
  _id, division, title, description, startingFrom
}`);

export async function getServices(division: Division): Promise<Service[]> {
  return sanityFetch<Service[]>(
    SERVICES_QUERY,
    { division },
    fallbackServices.filter((s) => s.division === division),
  );
}

const PROJECTS_QUERY = defineQuery(`*[_type == "project" && division == $division] | order(coalesce(date, string(year)) desc){
  _id, division, title, location, clientType, date, year, summary, url, images, featured
}`);

export async function getProjects(division: Division): Promise<Project[]> {
  return sanityFetch<Project[]>(
    PROJECTS_QUERY,
    { division },
    fallbackProjects.filter((p) => p.division === division),
  );
}

const TESTIMONIALS_QUERY = defineQuery(`*[_type == "testimonial"]{ _id, quote, name, division }`);

export async function getTestimonials(): Promise<Testimonial[]> {
  return sanityFetch<Testimonial[]>(TESTIMONIALS_QUERY, {}, fallbackTestimonials);
}
