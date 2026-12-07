/**
 * Sample content shown until a Sanity project is connected.
 * Once NEXT_PUBLIC_SANITY_PROJECT_ID is set, content comes from the Studio instead.
 * Anything in [square brackets] is a placeholder to replace with real details.
 */
import type { EventPackage, HireItem, Project, Service, SiteSettings, Testimonial } from "./types";

export const fallbackSettings: SiteSettings = {
  companyName: "Zintu Group (Pty) Ltd",
  tagline: "Prioritizing People",
  phone: "078 992 5346",
  whatsappNumber: "27789925346", // if this number is on WhatsApp
  email: "info@zintugroup.co.za",
  address: "Dibinkonzo Village, Sterkspruit, Eastern Cape",
  serviceAreas: ["Sterkspruit", "Joe Gqabi District", "Eastern Cape", "Nationwide on request"],
  cipcNumber: "[CIPC registration number]",
  csdNumber: "[CSD supplier number]",
  bbbeeLevel: "[B-BBEE level]",
  cidbGrading: "[CIDB grading]",
  taxCompliant: true,
  facebookUrl: "https://www.facebook.com/zintugroup/",
  instagramUrl: "",
  tiktokUrl: "",
};

export const fallbackHireItems: HireItem[] = [
  { _id: "h1", name: "2-pole stretch tent", slug: "2-pole-tent", category: "tents", capacity: "Seats about 100 guests", description: "Weatherproof tent for funerals, weddings and community events. Setup included." },
  { _id: "h2", name: "4-pole marquee tent", slug: "4-pole-tent", category: "tents", capacity: "Seats about 200 guests", description: "Large marquee for big gatherings and government events." },
  { _id: "h3", name: "Plastic chair", slug: "plastic-chair", category: "seating", capacity: "Per chair", description: "Sturdy white chairs, hired in any quantity." },
  { _id: "h4", name: "Chair cover", slug: "chair-cover", category: "decor", capacity: "Per cover", description: "White stretch covers with optional colour sashes." },
  { _id: "h5", name: "Trestle table", slug: "trestle-table", category: "tables", capacity: "Seats 8–10", description: "1.8m tables with optional white linen." },
  { _id: "h6", name: "Mobile toilet", slug: "mobile-toilet", category: "toilets", capacity: "Per unit", description: "Clean, serviced mobile toilets delivered and collected." },
  { _id: "h7", name: "Mobile fridge / cold room", slug: "mobile-fridge", category: "refrigeration", capacity: "Trailer unit", description: "Keep food and drinks cold for the whole event." },
  { _id: "h8", name: "PA sound system", slug: "pa-sound", category: "sound", capacity: "Up to 300 people", description: "Speakers, mixer and microphones, with an operator on request." },
  { _id: "h9", name: "Gas stove", slug: "gas-stove", category: "catering", capacity: "Per stove", description: "Gas stoves for cooking on site." },
  { _id: "h10", name: "Large cooking pot", slug: "pot", category: "catering", capacity: "Various sizes", description: "3-legged and large pots for catering." },
];

export const fallbackPackages: EventPackage[] = [
  { _id: "p1", name: "Funeral package", description: "Everything needed for a dignified send-off.", includes: ["2-pole tent", "100 chairs with covers", "2 mobile toilets", "PA system"] },
  { _id: "p2", name: "Wedding package", description: "A beautiful setup for your big day.", includes: ["Marquee tent", "Chairs & tables with linen", "Décor", "Mobile fridge", "Sound system"] },
  { _id: "p3", name: "Community & government event", description: "Reliable logistics for imbizos, launches and public events.", includes: ["Tents to size", "Seating for any number", "Toilets", "Stage & PA", "Setup crew"] },
];

export const fallbackServices: Service[] = [
  { _id: "c1", division: "construction", title: "Home & general building", description: "New homes, extensions and general building work." },
  { _id: "c2", division: "construction", title: "Construction management", description: "Planning, coordinating and supervising projects from start to finish." },
  { _id: "c3", division: "construction", title: "Quantity surveying", description: "Cost estimates, bills of quantities and budget control." },
  { _id: "c4", division: "construction", title: "House plans", description: "Building plans drawn up and submitted for approval." },
  { _id: "c5", division: "construction", title: "Plumbing & electrical", description: "Plumbing installations and electrical works." },
  { _id: "c6", division: "construction", title: "Carpentry, tiling & aluminium", description: "Roofing timber, doors, tiling, and aluminium windows and doors." },
  { _id: "c7", division: "construction", title: "Solar installation", description: "Solar power systems for homes and businesses." },
  { _id: "c8", division: "construction", title: "Borehole drilling", description: "Water access for homes, farms and communities." },
  { _id: "c9", division: "construction", title: "Machinery & tool hire", description: "Construction machinery and toolkits available for hire." },
  { _id: "t1", division: "tech", title: "Websites", description: "Fast, mobile-friendly websites for businesses and organisations." },
  { _id: "t2", division: "tech", title: "Web applications", description: "Booking systems, portals and internal tools built to fit how you work." },
  { _id: "t3", division: "tech", title: "Mobile apps", description: "Android and iOS apps for customers and teams." },
  { _id: "t4", division: "tech", title: "SEO & Google visibility", description: "Get found on Google and Google Maps by local customers." },
];

export const fallbackProjects: Project[] = [
  { _id: "pr1", division: "construction", title: "[Sample project — to be replaced in the Studio]", location: "Sterkspruit", clientType: "Private", summary: "Will add real projects with photos in the Studio under Zintu Construction → Projects.", featured: true },
  { _id: "pr2", division: "tech", title: "Zintu Group website", location: "zintugroup.co.za", clientType: "Internal", summary: "Group website with three divisions, built with Next.js and Sanity.", featured: true },
];

export const fallbackTestimonials: Testimonial[] = [];
