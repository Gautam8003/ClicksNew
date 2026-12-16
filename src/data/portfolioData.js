import {
  WEBSITE_SECTIONS,
  GALLERY_CATEGORIES,
  REGIONS,
  DEFAULT_SECTION_SLOTS,
  DEFAULT_GALLERY_ITEMS,
} from "../../shared/mediaSchema.js";

export {
  WEBSITE_SECTIONS,
  GALLERY_CATEGORIES,
  REGIONS,
  DEFAULT_SECTION_SLOTS,
  DEFAULT_GALLERY_ITEMS,
};

/**
 * Resolves a stored image reference (Cloudinary URL, /uploads/..., or bundled relative path)
 * into a browser-ready URL that works on localhost, Vercel, and GitHub Pages.
 */
export function resolveMediaUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  if (
    rawUrl.startsWith("http://") ||
    rawUrl.startsWith("https://") ||
    rawUrl.startsWith("data:") ||
    rawUrl.startsWith("/uploads/")
  ) {
    return rawUrl;
  }
  const cleanPath = rawUrl.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}

export const REGIONAL_GROUPS = [
  { id: "south", name: "South India" },
  { id: "north", name: "North India" },
  { id: "east", name: "East India" },
  { id: "west", name: "West India" },
];
