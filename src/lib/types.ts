export type Division = "events" | "construction" | "tech";

export type SanityImage = {
  _type?: "image";
  asset?: { _ref: string; _type?: "reference" };
  alt?: string;
  hotspot?: unknown;
  crop?: unknown;
};

export type SiteSettings = {
  companyName: string;
  tagline?: string;
  phone?: string;
  whatsappNumber?: string;
  email?: string;
  address?: string;
  serviceAreas?: string[];
  cipcNumber?: string;
  csdNumber?: string;
  bbbeeLevel?: string;
  cidbGrading?: string;
  taxCompliant?: boolean;
  companyProfileUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
};

export type HireItem = {
  _id: string;
  name: string;
  slug: string;
  category: string;
  description?: string;
  capacity?: string;
  priceFrom?: number;
  priceUnit?: string;
  images?: SanityImage[];
  featured?: boolean;
};

export type EventPackage = {
  _id: string;
  name: string;
  description?: string;
  includes?: string[];
  priceFrom?: number;
  image?: SanityImage;
};

export type Service = {
  _id: string;
  division: Division;
  title: string;
  description?: string;
  startingFrom?: number;
};

export type Project = {
  _id: string;
  division: Division;
  title: string;
  location?: string;
  clientType?: string;
  /** ISO date, e.g. 2026-12-05 */
  date?: string;
  year?: number;
  summary?: string;
  url?: string;
  images?: (SanityImage & { caption?: string })[];
  /** Photos from /public, used only for sample content before Sanity is connected */
  localPhotos?: string[];
  featured?: boolean;
};

export type Testimonial = {
  _id: string;
  quote: string;
  name?: string;
  division?: Division;
};
